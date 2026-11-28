# BEETLE RIDER の見た目の手引き（EC とそろえる回・2026-11-29）

ブランチ `design-ec-align`（DEV だけ。本番には出していない）。ページの部品を新しい見た目に書き直すときの決まり。

## 何をしているか

TAKE の依頼（2026-11-29）:
「フォントの使い方やヘッダー・フッターなど、ある程度は統一してほしいですが、明朝体の漢字をあえて使うような BEETLE RIDER らしいニュアンスはうまく残してほしいです。BEETLE RIDERは遊び心ある感じがテーマの一つですので、今このOCEANBEETLE Onlineの世界観プラス、その遊び心をより強調した感じにしてほしいです。今、特設ページで作ってるビートルラン（/beetle-run）のページ、そこもすごく遊び心があっていいじゃないですか。めっちゃ遊び心があるサイト。でも、ちゃんと UI としても扱いやすいものがいいです。」

- EC（oceanbeetle.com）の骨格にそろえる: 字体・区画の題・四角いボタン・角 0・線・動き・ヘッダー・スマホのメニュー・フッター
- BEETLE RIDER らしさは残す: 地は深い赤のまま（E-BIKE のページはピンクのまま）・日本語の題は明朝・遊び心
- 予約（Bokun）・計測・microCMS の中身・翻訳の文（`src/i18n/*.ts`）は変えない。見た目と UI の型だけ

## 値は1か所

| 何 | 場所 |
|---|---|
| 色・字体・角・線・幅の値（変数） | `src/styles/global.css` |
| 部品の形（`.br-*`） | `src/styles/skin.css` |
| 区画の題の部品 | `src/components/SectionTitle.astro` |
| 動き（ふわっと上がる・指に連動） | `src/components/SkinRuntime.astro` |
| 書き直しの見本 | `src/components/pages/HomePage.astro`・`src/components/Reviews.astro`・`src/components/Footer.astro` |

ページの中に色の値（`#C30E23` など）・字体の名前・角の数字を直接書かない。変数（`var(--color-brand)` など）か `.br-*` を使う。

## 字（声は1つ＋明朝）

| 使う所 | 書き方 | 中身 |
|---|---|---|
| 大きい題・車両の名前・大きい数字 | `class="br-d"` | Barlow Condensed 800 の斜体・大文字。大きさは `font-size: calc(clamp(…) * var(--br-k))` |
| 小さい英字（表の見出し・札・日付・ボタン） | `class="br-l"` / `class="br-label"` | Barlow Condensed 700・立った字・大文字・字間 0.055em |
| 本文 | 何も付けない | Libre Franklin＋端末の太いゴシック。14〜15px・行間 1.9・色は白（`#FFFFFFE6` まで） |
| 明朝の日本語（題の横・語りの文） | `class="br-m"` | Zen Old Mincho 700。BEETLE RIDER らしさ。日本語のページだけ |
| 縦書きの明朝（看板） | `class="br-kanji"` | 写真や題の脇に、今ある言葉から（鎌倉・聖域・鎌倉散策 など）。新しい言葉を作らない |
| 手書きの書き込み | `class="br-scrawl play-2 br-iblock"` | Permanent Marker。遊び心 2 以上で出る。英語の短い一言だけ |

大きさの目安（EC と同じ）: ページの上の題 `clamp(56px, 9.4vw, 120px)`・区画の題 `clamp(40px, 4.9vw, 64px)`・小さい題 `clamp(26px, 3.1vw, 38px)`（どれも `* var(--br-k)`）。

## 区画の題は `<SectionTitle>`

今までの「小さい英字ラベル（kicker）＋見出し＋副題」を、そのまま渡す:

```astro
<SectionTitle label={t(lang, 'chopper.fleet.label')} heading={t(lang, 'chopper.fleet.heading')} sub={t(lang, 'chopper.fleet.sub')} />
```

- 上に太い線 → 英字の大きい斜体 → 横に明朝の日本語。左ぞろえ（真ん中ぞろえにしない）
- `heading` が英字なら、それが大きい題（`label` は出ない。題の上の小さい英字ラベルという型をやめたため）
- `heading` が日本語なら、`label` が大きい英字の題、`heading` が横の明朝
- `sub` が日本語で、横の明朝がまだ無ければ、`sub` が横の明朝になる。英語の `sub` は題の下の1行
- `size="page"`（ページの上の題）／`"section"`（既定）／`"sub"`（脇役の題）。`as="h1"` で見出しのレベルを変える。`rule={false}` で線なし
- `label` も `heading` も英字で、`label` の言葉を残したいときは、`heading` に1つにまとめない（言葉を作らない）。`label` を捨てる

## ボタン・リンク・札

| 何 | 書き方 |
|---|---|
| 押して進むボタン（赤） | `class="br-btn"` |
| 白いボタン（写真や赤い地の上） | `class="br-btn br-btn--white"` |
| 白抜き（線だけ） | `class="br-btn br-btn--line"` |
| 墨（紙や白い地の上） | `class="br-btn br-btn--ink"` |
| E-BIKE のピンク | `class="br-btn br-btn--ebike"` |
| 大きい・小さい・幅いっぱい | `br-btn--lg`・`br-btn--sm`・`br-btn--block` |
| 右下に浮かぶ予約のボタン | `class="br-btn br-book-float"`（今の id とスクリプトは残す） |
| 下線のリンク（一覧を見る など） | `class="br-more"` |
| 外へ出るリンク | `br-ext` を足す（後ろに ↗ が付く） |
| 小さい札（E-BIKE／CHOPPER・AVAILABLE など） | `class="br-chip"`（`--ebike`・`--ink`・`--white`・`--line`） |
| 開く・閉じるの「＋」 | `<i class="br-plus"></i>`（親に `.is-open` か `aria-expanded="true"` で「−」） |

- 🔴 Bokun の予約ボタンは、`bokunButton` のクラス・`id`・`data-*`・`disabled` を1文字も変えない。見た目のクラスだけ `br-btn …` に替える
- ボタンとリンクの後ろに矢印「→」を付けない（スライドの前へ・次への矢印は残してよい。四角いボタンに）

## 行・表・写真

- 行の区切りは点線: 親に `class="br-rows"`、行は `class="br-row"`（`dt`＝小さい英字／`dd`＝本文）。紙・白い地の上は親に `br-on-paper`
- 仕様の表・料金の内訳・FAQ・店の情報は、線で囲ったマスではなく点線の行に
- 写真のマス: `class="br-photo"`（枠なし・角 0・乗せると 1.04 倍）。下に字を重ねるなら `br-shade` を足す
- microCMS の写真は今までどおり `<CmsImage … naturalWidth naturalHeight>`（`width` の数字を変えない＝作り直しのたびに写真を取り直さないため）

## 幅・余白・ページの上の写真

- 幅は `class="br-wrap"`（最大 1200px・左右 `clamp(20px, 5vw, 44px)`）。区画の上下は `class="br-sec"`
- ヘッダーは流れの中（sticky）。ページの上に `pt-[66px]` などのすき間は要らない
- ページの上の大きい写真は `class="br-hero-h"`（画面の高さ − 上の帯 − ヘッダー）。`h-screen`・`100svh` をそのまま使わない

## 動き

- スクロールで出るのは「ふわっと上がる」だけ。今までどおり `class="reveal"` を付ける（最初から見えている部品は動かない。`reveal-delay-*` は効かない＝自動で 0.07 秒ずつずれる）
- 指（スクロール）に連動させたいとき: 部品に `data-scrub` を付けると `--p`（0〜1）が入る。CSS で `stroke-dashoffset: calc(1 - var(--p, 1))` などに使う。線の上を走らせたい点は `data-scrub-path="#線のid"`
- 写真は乗せると 1.04 倍。色は 0.2 秒で変わる

## 遊び心（`<html data-play="1|2|3">`）

| 強さ | 中身 |
|---|---|
| 1 そろえる | EC の骨格＋明朝だけ |
| 2 遊ぶ（既定） | ＋手書きの一言・紙とテープ（レビュー）・スクロールで伸びる線・ヘッダーの下を走るチョッパー |
| 3 もっと | ＋スタンプなど |

- 2 以上だけ出す部品に `class="play-2"`、3 だけは `class="play-3"`。出し方に合わせて `br-block`・`br-iblock`・`br-flex` を足す（何も足さなければ元の表示）
- 材料は BEETLE RUN の特設ページ（`AfterRunPage.astro`）と同じ: 紙 `br-paper`・テープ `br-tape br-tape--tl|tr|top`・手書き `br-scrawl`・スタンプ `br-stamp`・ポラロイド `br-polaroid`・手描きの線 `br-swash`
- 1ページに手書きは3つまで。操作のじゃまになる所（ボタンの上・フォームの中）に置かない。予約までの道筋（車両を選ぶ → 予約）を分かりにくくしない
- 足した言葉は、報告に全部書く（TAKE が選べるように）

## 🔴 入れないもの（TAKE が EC でやめさせた）

- ボタン（CTA）とフッターを斜めにする・斜めの箱（札）を足す（`clip-path`・`skew` を押すものに付けない）
- 格子状の線（マスを線で囲う）・薄い 1px の灰色の線・丸い角（`rounded-*` を新しく書かない。小さい丸い点は可）
- 字間の広い小さな英字ラベル（`tracking-[0.2em]` の 11px など）・題の上の赤い小さな英字・「01 ——」の番号
- 灰色の小さい字（`text-white/40` など。小さい字は白か `var(--br-mute)`）
- 色の面を足す（頼まれていない帯・箱の地の色）
- 倒れて起きる・折りたたみで出る・勝手に浮かぶ・跳ねる・背景で字が流れる動き
- ダッシュ「—」「–」（文の中でも使わない）
- 「OCEAN BEETLE」と間を空ける表記（常に `OCEANBEETLE`）

## 変えないもの

- `src/i18n/*.ts`（翻訳の文）・`src/lib/*`・`src/data/*`・`astro.config.mjs`・`public/utm-tracker.js`
- 構造化データ（`schema`）・`gtag`・`data-cv-*`・Bokun のウィジェットの `id`／`data-src`
- 予約のスクリプトが触る `id`（`planCards`・`floatingCta`・`galleryTrack`・`sliderTrack` など）
- BEETLE RUN の特設ページ（`AfterRunPage.astro`・`AfterRunBanner.astro`）

## 撮って確かめる

```bash
npm run build                                   # 作り直し（写真はキャッシュから。約15秒）
python3 -m http.server <ポート> --directory dist  # 配る
node ~/brdesign_tools/brshot.js http://localhost:<ポート> <出力フォルダ> 1440 "/chopper/" @full @play=2   # PC・ページ全体
node ~/brdesign_tools/brshot.js http://localhost:<ポート> <出力フォルダ> 390 "/chopper/" @full @play=2    # スマホ
node ~/brdesign_tools/brshot.js http://localhost:<ポート> <出力フォルダ> 390 "/chopper/" @menu            # スマホのメニュー
```

手を入れる前の本番の画面は `~/brdesign_shots/before/`（PC 1440・スマホ 390）。
