#!/bin/zsh
# DEV に出す口はこれ1つ。組み終わった dist だけを出し、出したあと全部のファイルが開くかを確かめる。
# 12/27: 組んでいる途中の dist を出してしまい、1,741 ページのうち 1,660 ページが 404 になった（TAKE「not found になってます」）。
# 使い方: BR_TOUR=1 npm run -s build && zsh scripts/deploy_dev.sh   （別のフォルダなら 第1引数にブランチの名前）
set -e
cd "${0:A:h}/.."
B=${1:-design-dir10}
if pgrep -f "$PWD/node_modules/.*astro.* build" >/dev/null || [ -n "$(find dist -type f -mtime -12s | head -1)" ]; then
  echo "止めた: dist をまだ組んでいる（または組み終わって12秒たっていない）"; exit 1; fi
N=$(find dist -name index.html | wc -l | tr -d ' ')
[ "$N" -ge 1700 ] || { echo "止めた: dist のページが $N しか無い（いつもは 1,738 以上）"; exit 1; }
L=$(mktemp)
NODE_OPTIONS="--dns-result-order=ipv4first --network-family-autoselection-attempt-timeout=2000" env -u CLOUDFLARE_API_TOKEN \
  npx wrangler pages deploy dist --project-name beetle-rider --branch "$B" --commit-dirty=true > "$L" 2>&1 || { tail -5 "$L"; exit 1; }
U=$(grep -oE 'https://[0-9a-f]{8}\.beetle-rider\.pages\.dev' "$L" | head -1)
echo "出した: $U（$N ページ）"
sleep 3
python3 scripts/check_live.py "$U"
