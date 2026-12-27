#!/usr/bin/env python3
"""出したあとに、dist の全部のファイルが公開先で開くかを確かめる（1つでも開かなければ終了コード1）。
12/27: DEV に出した版で 1,741 ページのうち 1,638 ページが 404 になっていたのに気づかなかった（TAKE「not found になってます」）ので作った。
使い方: python3 scripts/check_live.py https://<版の番号>.beetle-rider.pages.dev [dist]
"""
import concurrent.futures as cf, collections, os, subprocess, sys, tempfile, time, urllib.parse

host, root = sys.argv[1].rstrip('/'), (sys.argv[2] if len(sys.argv) > 2 else 'dist')

paths = []
for d, _, fs in os.walk(root):
    rel = os.path.relpath(d, root)
    base = '/' if rel == '.' else '/' + rel + '/'
    for f in fs:
        if f in ('_headers', '_redirects', '_routes.json', '404.html', '.DS_Store'): continue
        paths.append(base if f == 'index.html' else base + f)

def run(ps):
    """curl を並べて流す（1本の線で何十件も頼めるので、1件ずつより速い）。版の番号の URL は端の控えが無いので、元の中身が分かる"""
    with tempfile.NamedTemporaryFile('w', suffix='.txt', delete=False) as f:
        for p in ps: f.write(f'url = "{host}{urllib.parse.quote(p)}"\noutput = "/dev/null"\n')
    out = subprocess.run(['curl', '-s', '-Z', '--parallel-max', '40', '-I', '-m', '25', '-H', 'Cookie: lang=ja; br_c=JP', '-H', 'Accept-Language: ja',
                          '-w', '%{http_code} %{url_effective}\n', '-K', f.name], capture_output=True, text=True).stdout
    os.unlink(f.name)
    got = {}
    for line in out.splitlines():
        code, _, u = line.partition(' ')
        got[urllib.parse.unquote(u[len(host):])] = int(code)
    return got

def part(ps):
    got = run(ps)
    for i in range(3):  # つながらなかった物・混んでいた物だけ、もう一度
        again = [p for p in ps if got.get(p, 0) in (0, 429) or got.get(p, 0) >= 500]
        if not again: break
        time.sleep(1 + i); got.update(run(again))
    return [(p, got.get(p, 0)) for p in ps]

n = 6
with cf.ThreadPoolExecutor(n) as ex: res = [x for r in ex.map(part, [paths[i::n] for i in range(n)]) for x in r]
# 出してから行き渡るまで何十秒か 404 が混じる（12/27 に 336件 → 1分後 0件）。開かない物だけ、2分まで見直す
end = time.time() + 120
while any(s != 200 for _, s in res) and time.time() < end:
    left = [p for p, s in res if s != 200]
    print(f'  行き渡り待ち: あと {len(left)} 件', flush=True); time.sleep(10)
    res = [x for x in res if x[1] == 200] + part(left)
bad = sorted((p, s) for p, s in res if s != 200)
print(f'{host}: {len(res)} 件のうち 開いた {len(res)-len(bad)}・開かない {len(bad)}', dict(collections.Counter(str(s) for _, s in bad)))
for p, s in bad[:30]: print(' ', s, p)
sys.exit(1 if bad else 0)
