# BEETLE RIDER の見た目の手引き（EC とそろえる回・2026-11-29）

ブランチ `design-ec-align`（DEV だけ。本番には出していない）。ページの部品を新しい見た目に書き直すときの決まり。

## 何をしているか

TAKE の依頼（2026-11-29）:
「フォントの使い方やヘッダー・フッターなど、ある程度は統一してほしいですが、明朝体の漢字をあえて使うような BEETLE RIDER らしいニュアンスはうまく残してほしいです。BEETLE RIDERは遊び心ある感じがテーマの一つですので、今このOCEANBEETLE Onlineの世界観プラス、その遊び心をより強調した感じにしてほしいです。今、特設ページで作ってるビートルラン（/beetle-run）のページ、そこもすごく遊び心があっていいじゃないですか。めっちゃ遊び心があるサイト。でも、ちゃんと UI としても扱いやすいものがいいです。」

TAKE の続きの依頼（2026-11-30 夜）:
「ビートルライダー：今のフォントなどのルールを入れたまま、遊び心がある感じにしてほしい（明朝体の細いやつを使ったり、元々使ってたものなど）」「会社情報など足りないところも入れたりしてください」「ビートルライダーは地図とかのクリエイティブも新ECにあわせてね」。
3サイト共通の決まり（EC の 11/30 の変更・地図の描き方）は `OCEANBEETLE_OS/01_PROJECTS/Websites/OceanBeetle_Site/資料/20261129_3サイト共通_デザインの決まり.md`。

- EC（oceanbeetle.com）の骨格にそろえる: 字体・区画の題・四角いボタン・角 0・線・動き・ヘッダー・スマホのメニュー・フッター
- BEETLE RIDER らしさは残す: 地は深い赤のまま（E-BIKE のページはピンクのまま）・日本語の題は明朝・遊び心
- 予約（Bokun）・計測・microCMS の中身・翻訳の文（`src/i18n/*.ts`）は変えない。見た目と UI の型だけ

## 値は1か所

| 何 | 場所 |
|---|---|
| 色・字体・角・線・幅の値（変数） | `src/styles/global.css` |
| 部品の形（`.br-*`） | `src/styles/skin.css` |
| 区画の題の部品 | `src/components/SectionTitle.astro` |
| 動き（ふわっと上がる・指に連動・動きの段と共通の動きの部品）・地図の絵の1単位（`--mu`） | `src/components/SkinRuntime.astro`（CSS は `skin.css` の最後の「動き（12/02）」・カーブの値は `global.css` の `--br-ease-out`・`--br-ease-io`） |
| 遊び心と動きの段を決める所（描く前に `<html data-play>`・`<html data-motion>`） | `src/layouts/BaseLayout.astro` の head の小さいスクリプト |
| 地図と線のアイコンの部品（`.br-map`・`.br-ico`） | `src/styles/skin.css` の 12（値は `global.css` の `--map-*`・`--br-pen-icon`） |
| トップの題が上がる動きの始まりの合図（`html.br-ready`） | `src/components/PageLoader.astro` |
| 表示のときダッシュを外す（`noDash`・`splitDash`・12/02） | `src/components/text/noDash.ts`（i18n・microCMS・data の文は変えずに、出すときに通す。下の「入れないもの」） |
| グループのほかのサイト（ヘッダーの板・スマホのメニュー・フッターの列で同じ3つ） | `src/components/groupSites.ts` |
| 上の帯・ヘッダー・スマホのメニュー／フッター | `src/components/Header.astro`／`src/components/Footer.astro`（形は `skin.css` の 5・6・7。下の「上の帯・ヘッダー・スマホのメニュー・フッター」） |
| 書き直しの見本 | `src/components/pages/HomePage.astro`・`src/components/Reviews.astro`・`src/components/Footer.astro`（12/02 の組み） |
| CHOPPER の共通の部品（12/02・点検の直し） | `src/components/chopper/LicenseCard.astro`（免許のチェックの紙のカード）・`chopper/RideRules.astro`（Before You Ride の中身＝語りのチェックの行・THINK YOU CAN / HANDLE THIS?・約束ごと・ライドガイドの板）・`chopper/RideGuideCard.astro`（ライドガイドへの白い板）。どれも CHOPPER の一覧と車両のページの両方が使う＝形がそろったまま。`LicenseCard` は行き先の3ページ、`RideGuideCard` は FAQ の CHOPPER のタブも使う |
| トップの写真の写し（srcset・12/02） | `src/components/home/photos.ts`（元の写真のパスから srcset を返す）・`src/components/home/home-photos.json`（写しの一覧）。写しは `public/assets/home/`。作るのはリポジトリの外の `~/brdesign_tools/maps/home/home_photos.mjs`（JOURNAL の記事を足したら流し直す） |
| JOURNAL の表紙の見せる位置（12/02） | `src/components/info/journalCover.ts`（`coverStyle(cover)`＝縦長の表紙で顔が切れないように object-position だけを書く）。JOURNAL の一覧・記事のページ・トップの RIDE JOURNAL が使う |

ページの中に色の値（`#C30E23` など）・字体の名前・角の数字を直接書かない。変数（`var(--color-brand)` など）か `.br-*` を使う。

## 字（声は1つ＋明朝）

| 使う所 | 書き方 | 中身 |
|---|---|---|
| 大きい題・車両の名前・大きい数字 | `class="br-d"` | Barlow Condensed 800 の斜体・大文字。大きさは `font-size: calc(clamp(…) * var(--br-k))` |
| 小さい英字（表の見出し・札・日付・ボタン） | `class="br-l"` / `class="br-label"` | Barlow Condensed 700・立った字・大文字・字間 0.055em |
| 本文 | 何も付けない | Libre Franklin＋端末の太いゴシック。14〜15px・行間 1.9・色は白（`#FFFFFFE6` まで） |
| 明朝の日本語（題の横・語りの文） | `class="br-m"` | Zen Old Mincho 700。BEETLE RIDER らしさ。日本語のページだけ |
| 縦書きの明朝（看板） | `class="br-kanji"` | 写真や題の脇に、今ある言葉から。新しい言葉を作らない。12/02: トップの扉の「鎌倉散策」「聖域」・CHOPPER の「聖域」・NOT JUST A RENTAL の「鎌倉」は外した（H1・C1・H3）。E-BIKE の扉の「鎌倉散策」は細い明朝の縦書き（2字×2列・E1） |
| 手書きの書き込み | `class="br-scrawl play-2 br-iblock"` | Permanent Marker。遊び心 2 以上で出る。英語の短い一言だけ |
| 細い明朝（語りの文・題の下の一言） | `class="br-mt"` | 端末の Hiragino Mincho（W3）、無ければ Noto Serif JP 300。本番の ABOUT の語りの文の字（11/30 TAKE「明朝体の細いやつ」）。日本語のページだけ・15px 以上・白か `#FFFFFFE6`（薄い灰色にしない）。`SectionTitle` の題の下の1行（`sub`）が日本語なら自動で付く |
| かすれた英字（本番から引き継いだ遊び） | `class="br-dirt play-2 br-iblock"` | Rubik Dirt。本番の CHOPPER のページの赤い大きい一言の字。遊び心 2 以上・1ページに1〜2か所・押すものと本文には使わない。言葉は今ある文から（新しく作らない） |

- 明朝は2つの太さ: 太い明朝 `.br-m`（題の横・看板・`.br-kanji`）と細い明朝 `.br-mt`（語り）。1つの区画に両方を並べるときは、太い方を短く、細い方を長くする

大きさの目安（EC と同じ）: ページの上の題 `clamp(56px, 9.4vw, 120px)`・区画の題 `clamp(40px, 4.9vw, 64px)`・小さい題 `clamp(26px, 3.1vw, 38px)`（どれも `* var(--br-k)`）。

## 区画の題は `<SectionTitle>`

今までの「小さい英字ラベル（kicker）＋見出し＋副題」を、そのまま渡す:

```astro
<SectionTitle label={t(lang, 'chopper.fleet.label')} heading={t(lang, 'chopper.fleet.heading')} sub={t(lang, 'chopper.fleet.sub')} />
```

- 上に太い線 → 英字の大きい斜体 → 横に明朝の日本語。左ぞろえ（真ん中ぞろえにしない）
  - 🔴 6回目（12/08 夜）から: 上の太い線は既定で出ない（要る所だけ `rule`）・明朝の日本語は英字の下。下の「6回目（12/08 夜）で変わった決まり」
- `heading` が英字なら、それが大きい題（`label` は出ない。題の上の小さい英字ラベルという型をやめたため）
- `heading` が日本語なら、`label` が大きい英字の題、`heading` が横の明朝
- `sub` が日本語で、横の明朝がまだ無ければ、`sub` が横の明朝になる。英語の `sub` は題の下の1行
- `size="page"`（ページの上の題）／`"section"`（既定）／`"sub"`（脇役の題）。`as="h1"` で見出しのレベルを変える。`rule={false}` で線なし。`rise={false}` で、動きの段 2 以上でも字が床から上がらない（12/01 と同じふわっと）
- 英字と明朝の中には、床から上がるための入れ物（`.br-title__en ＞ .br-rise-ln ＞ .br-rise-in`）がある（12/02）。ページの CSS で `.br-title__en > …` と子を直に指さない（字の大きさ・字体・折り返しは `.br-title__en` に書けば中が受け継ぐ）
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
| 一覧への入口を置く行（すべて見る・一覧へ） | 行に `class="br-more-end"`（PC＝768px 以上では並びの右の端。スマホは左） |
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
- `public/` の大きい写真を小さく出すときは、幅を変えた webp の写し＋ `srcset` と `sizes`（12/02: トップ＝幅 600・800・1200 の写し・`home/photos.ts`／E-BIKE の仕様のカード＝幅 600・960 の写し `public/assets/ebike/*-600.webp`・`*-960.webp`）。元の写真は消さない（ほかの所が使う）。`sizes` は枠の実測に、写真がゆっくり動く分（`data-par` の 1＋値 倍）と枠に切る分を掛けた値

## 幅・余白・ページの上の写真

- 幅は `class="br-wrap"`（最大 1200px・左右 `clamp(20px, 5vw, 44px)`）。区画の上下は `class="br-sec"`
- ヘッダーは流れの中（sticky）。ページの上に `pt-[66px]` などのすき間は要らない
- ページの上の大きい写真は `class="br-hero-h"`（画面の高さ − 上の帯 − ヘッダー）。`h-screen`・`100svh` をそのまま使わない

## 上の帯・ヘッダー・スマホのメニュー・フッター（12/02・3回目の作り）

- 上の帯 `.br-topbar`: 白い地に墨の字（G2）。流れの中（sticky ではない）＝スクロールすると流れて消え、深い赤のヘッダー（`position: sticky; top: 0`）だけが上に残る
- ブラウザの上の色（`<meta name="theme-color">`）: 最初は深い赤 `#2D0A0A`（読み込みの幕・ヘッダー・ページの地と同じ）。幕が上がると、上の帯が見えている間は白 `#ffffff`、帯が消えてヘッダーだけになると `#2D0A0A`（`Header.astro` のスクリプト・IntersectionObserver）＝iPhone の Safari の上の帯が、いつもすぐ下の色とつながる。`site.webmanifest` の色も `#2D0A0A`
  - iPhone の Safari（iOS 26〜）は theme-color を読まない。画面の上に触れている固定（fixed・sticky）の部品の色、無ければ body の地の色で時計の所を塗る（12/02 にシミュレーターで試した: html だけ白にしても効かない・1px や透明の固定の部品は数えない・30px の白い固定の部品なら白になる）。そこで、上の帯の真後ろに同じ高さの白い固定の帯 `.br-topbar-tint`（z-index 1・上の帯は 2）を置き、上の帯が全部見えている間（ページのいちばん上）だけ `.is-on` で出す。少しでも送ると消え、ヘッダーが上に着くと Safari はヘッダーの深い赤で塗る
- ヘッダー（PC・1081px 以上）: ロゴ → E-BIKE・CHOPPER・JOURNAL・ACCESS・FAQ の5つ → 「OCEANBEETLE GROUP ⌄」の板（Online Store・Motorcycle Sales・Custom Parts。乗せる・Tab で入る・押す（タブレット）と下に出る。`.br-gm`）→ 言語のボタン
  - CHOPPER に乗せたときのメガメニュー（行き先・車両の写真）は無い（G3）。`BaseLayout` は車両を取らない（ヘッダーに `vehicles` を渡さない・12/02 のまとめ）
  - ABOUT はヘッダーとスマホのメニューに無い（フッターの INFO に小さく・A1）
  - 今いるページの赤は `activePage`。規約の3ページは `'legal'`（どれも赤くしない）
- スマホのメニュー（1080px 以下）: 三本線 → 右から白い板（幅 352px まで・後ろに幕）。平らな1つの並び: Ride（E-BIKE・CHOPPER＝大きい斜体）→ Info（JOURNAL・ACCESS・FAQ）→ OCEANBEETLE GROUP の3つ → インスタの2つのボタン。ベージュの地・開け閉めの「＋」と2列の一覧・いちばん下の車両の写真は無い（M1〜M3）。段 2 以上で行が右から順に出る
- フッター（上から）: FOLLOW THE RIDE.（インスタの2つのアカウント。札＋写真3枚を1つのリンクにし、2つ目は1段下げる＝EC の「段々」。写真は各アカウント3枚まで＝CMS で4枚以上にしても先頭の3枚だけ）→ 上の太い線 → 店（左にロゴ・名前・Google マップのボタン、右に住所・駅から・営業時間・電話の点線の4行）→ リンクの列（Ride・Chopper Destinations・Info・OCEANBEETLE GROUP の3つ）→ 最後の行（言語・お問い合わせ・規約の3つ＝サイトの中のページ・© 2026 OCEANBEETLE Inc.）。運営会社の行（Company）は無い（H8）

## 規約のページ・ライドガイド（12/02・3回目で足したページ）

- 規約の3ページ（`/privacy/`・`/tokushoho/`・`/important/`・英語は `/en/` の下）: `src/components/pages/LegalPage.astro` と `src/components/legal/`（`docs.ts`＝文・`LegalBlocks.astro`＝区画の中身）。クラスの頭は `lg-`。3つを同じ組み（ページの上の題 → 3つの切り替え → 最終更新日と運営会社 → 目次 → 区画）・真ん中の1列 760px。規約は遊ばない（遊び心 1・2・3 で同じ）。ページの上の題は、日本語の明朝をいつも英字の下の行に置く（`SectionTitle` に `class="lg-head"`）。スマホ（700px 以下）は英字を、いちばん長い題（IMPORTANT INFORMATION）が1行に入る大きさにする＝3ページで切り替えのボタンの高さがそろい、切り替えても上下に跳ばない（12/02 点検 R2-R2-13）。遊び心 3 の赤いマーカーと、その下をあける 0.22em（`skin.css` の 9b）は規約のページでは使わない。最終更新日は規約ごと（`docs.ts` の `LEGAL_UPDATED`）。元の Notion と短くした文の対応は OS の `01_PROJECTS/Websites/BEETLE_RIDER_Site/資料/20261202_規約3ページ_元と短くした文.md`。入口はフッターの最後の行
- チョッパーのライドガイド（`/chopper/ride-guide/`・`/en/chopper/ride-guide/`）: `src/components/pages/RideGuidePage.astro`（クラスの頭は `rg-`）。写真は `public/assets/ride-guide/`（TAKE の写真）。料金所とガソリンのノズルは SVG の絵（ネットの写真は使わない＝TAKE 10/14）。入口: フッターの Ride の列・ライドガイドの白い板（部品 `chopper/RideGuideCard`。CHOPPER の一覧と車両のページの Before You Ride の中・FAQ の CHOPPER のタブ＝3か所で同じ形。12/02 点検 R2-R2-17。FAQ の 760px の列では、PC でも板をタブレットの組み＝左に題と決まり・下にボタン）・行き先の3ページの出発前の欄の下の文字のリンク（`br-more`）

## 動き

- 動きは段で出し分ける（12/02・下の「動きの段」）。ここに書いたのは段 1（12/01 の DEV と同じ）からある動き
- スクロールで出る基本は「ふわっと上がる」。今までどおり `class="reveal"` を付ける（最初から見えている部品は動かない。`reveal-delay-*` は効かない＝自動で 0.07 秒ずつずれる）
- 指（スクロール）に連動させたいとき: 部品に `data-scrub` を付けると `--p`（0〜1）が入る。CSS で `stroke-dashoffset: calc(1 - var(--p, 1))` などに使う。線の上を走らせたい点は `data-scrub-path="#線のid"`
- 区画の題（`SectionTitle`）の中の線は、指に連動させない。題が画面に入ったとき1回だけ引く（太い線＝EC の x2・遊び心 3 の赤いマーカー・題の横の手描きの線）。`SectionTitle` に `data-scrub` を付けない（12/01）
- トップの大きい題は、読み込みのとき1回、床の下から上がる（EC の h2）: `<h2 class="… br-x1-h"><span class="br-x1-ln" style="--l:1"><span class="br-x1-in">題</span></span></h2>`（`--l` は何行目か・0.14 秒ずつ遅れる）。読み込みの幕（`PageLoader`）が上がり始めるとき `<html>` に `.br-ready` が付き、そこから動く。トップの2枚の扉の題だけに使う（EC もトップの題だけ）
- 写真は乗せると 1.04 倍。色は 0.2 秒で変わる

## 遊び心（`<html data-play="1|2|3">`）

> 🔴 12/04（4回目）に外した。この節の段（2・3）と材料は今は効かない（戻すときは git から）。`<html data-play>` はいつも 1 で、URL の切り替えも読まない。遊び心は下の「4回目（12/04）」のとおり、アプリの操作で出す。

| 強さ | 中身 |
|---|---|
| 1 そろえる（既定・12/02 TAKE「全体的に遊び心は1番をベースに作ってください」） | EC の骨格＋明朝だけ |
| 2 遊ぶ（12/01 までの既定） | ＋手書きの一言・紙とテープ（レビュー）・スクロールで伸びる線・ヘッダーの下を走るチョッパー |
| 3 もっと | ＋スタンプなど |

- 🔴 既定は 1（12/02）。1 のときにページが完成して見えること＝`play-2` だけの部品が消えた所に穴が空かない。2・3 でも崩れないこと
- DEV では `?play=1〜3` で切り替え（このタブの間おぼえる。おぼえる名前は `br_play2`＝既定を替える前の「2」を引きずらない）。本番は 1 に固定

- 2 以上だけ出す部品に `class="play-2"`、3 だけは `class="play-3"`。出し方に合わせて `br-block`・`br-iblock`・`br-flex` を足す（何も足さなければ元の表示）
- 材料は BEETLE RUN の特設ページ（`AfterRunPage.astro`）と同じ: 紙 `br-paper`・テープ `br-tape br-tape--tl|tr|top`・手書き `br-scrawl`・スタンプ `br-stamp`・ポラロイド `br-polaroid`・手描きの線 `br-swash`
- 1ページに手書きは3つまで。操作のじゃまになる所（ボタンの上・フォームの中）に置かない。予約までの道筋（車両を選ぶ → 予約）を分かりにくくしない
- 足した言葉は、報告に全部書く（TAKE が選べるように）

## 動きの段（12/02・`<html data-motion="0|1|2|3">`）

TAKE 12/02 G5「全体的なアニメーションを増やしてください」。増やした動きを、前（12/01）と見比べられるように段に分けた。

| 段 | 中身 | 本番 |
|---|---|---|
| 0 止める | 動きなし（比べる用）。出てくる部品は最初から出ている・指に連動する線は描き終えた形・旗の帯も止まる。端末の「視差効果を減らす」がオンなら、どこでも 0 | |
| 1 今まで | 12/01 の DEV と同じ（ふわっと上がる・指に連動・トップの扉の題・国の帯の数・旗の帯） | |
| 2 増やす（既定・おすすめ） | ＋区画の題が床から上がる・順に出る・写真がゆっくり動く・覆いが開く・数が増える・下線が左から伸びる・レビューの星が灯る | ここに固定 |
| 3 もっと（おすすめしない） | ＋英字の題が1字ずつ上がる（遅くて読みにくい）・写真が大きい所から縮みながら開く（EC で TAKE が止めた拡大に近い）・旗の帯が指の速さで速くなる（目が追いにくい） | |

- 🔴 **動きは 2 で決まり（12/07 TAKE「アニメーションの動きも2でいい」）。** DEV の画面の下の切り替えの帯は外した（`SkinRuntime` の 6・`skin.css` の 11）。前の帯がタブにおぼえさせた段（`br_motion`）も読まない＝本番も DEV もどのページも段 2（端末の「視差効果を減らす」だけ 0）
- `?motion=0〜3` は DEV でアドレスに付けて開いたそのページだけ効く（撮る道具・点検の道具が段を変えて確かめるため。おぼえない・画面には出さない・本番のドメインでは読まない）
- `<html>` には段 2 以上で `data-mo2`、3 で `data-mo3` も付く（BaseLayout の head のスクリプト＝最初の描画からずれない）。ページの CSS は `[data-mo2] .x { … }`・`[data-mo3] .x { … }` と書く。段 1 では何も変えない＝12/01 と同じ見た目と動き
- 🔴 ページの `<style>`（scoped）では、html の所を `:global()` で包む: `:global(html[data-mo2]) .x { … }`（遊び心の `:global(html[data-play="3"])` と同じ。Astro は区切りごとに `data-astro-cid-…` を足す＝そのまま `[data-mo2] .x` と書くと html に付かず効かない）。`is:global` の style なら `html[data-mo2] .ページの外枠 .x { … }`
- 新しい動きは段 2 から（おすすめしないが TAKE に見せる価値がある案は段 3 にだけ）。HTML の印は `data-mo-lv="3"` で「段 3 から」にできる（既定は 2）
- 動かすのは transform（translate・scale を含む）・opacity・clip-path だけ。「指に連動」か「画面に入ったとき・乗せたときに1回」。勝手に繰り返す・浮かぶ・跳ねる・倒れて起きる・折りたたみで出る動きは入れない
- 指に連動する部品の位置は、読み込み・幅や中身の高さが変わったときに測っておく（スクロールのたびに layout を読まない）。書くのは transform・clip-path・`--p` だけ
- カーブは `var(--br-ease-out)`（出る・上がる）と `var(--br-ease-io)`（線を引く・覆いが開く・下線）。時間の目安: ふわっと 0.8〜0.9 秒・床から上がる 0.68 秒・線 1 秒・下線 0.3 秒・ずらし 0.07 秒

### 共通の動きの部品（段 2 以上で効く。段 0・1 では何もしない）

| 何 | 書き方 | 中身 |
|---|---|---|
| 区画の題が床から上がる | `<SectionTitle>` を使えば自動（この題だけ上げないときは `rise={false}`＝12/01 と同じふわっと） | 英字の題 → 0.14 秒遅れて横の明朝 → 題の下の1行と中の部品がふわっと。下にある題は画面に入ったとき1回（太い線と同じ時）、読み込んだときに見えている題（ページの上の題）は読み込みの幕が上がるとき1回。トップの扉の題（`br-x1-h`）と同じ値 |
| 順に出る | 並びの親に `data-stagger`（値＝1つごとの遅れの秒・既定 `0.07`） | 画面に入ったとき1回、子が左から（並びの順に）下から 18px・0.8 秒で出る。親の `reveal` の代わりになる（親に `reveal` があっても段 2 以上では子が順に出る）。子は block・flex・grid の中の部品にする（行内の span は動かず薄く出るだけ）。子のふだんの傾き・位置・transition はそのまま |
| 写真がゆっくり動く | 枠に `data-par="0.12"`（動かす物に `data-par-in`。無ければ最初の img・video・svg・picture の中の img） | 枠が画面を下から上へ横切る間に、中の写真がスクロールより少しゆっくり動く（指に連動）。写真は 1＋値 倍に大きくなり、上下に 値÷2 ずつ動く＝端は見えない。値の目安 0.08〜0.2（0.4 まで）。枠は `overflow: hidden` になる。乗せたときの 1.04 倍はそのまま掛け合わさる |
| 覆いが開く | 枠に `data-clip="right"`（`left`・`up`・`down`・`x`・`y`）。開き始めと開き切る所は `data-clip-start="0.98"`・`data-clip-end="0.6"`（上の端が画面のどの高さか） | スクロールに連動して、枠の中で覆いが開く（clip-path）。right＝左から右へ・left＝右から左へ・up＝下から上へ・down＝上から下へ・x＝真ん中から左右へ・y＝真ん中から上下へ。読み込んだときに見えている部品は覆わない。ページのいちばん下でも開き切る |
| 数が増える | 数だけを包んだ span に `data-count`（はじめの数は `data-count-from`・時間は `data-count-dur`＝ms） | HTML には最後の数を書く（検索と JS なしで正しい）。画面に入ったとき1回、0 から最後の数へ 1.2 秒（終わりほどゆっくり）。小数の桁・「,」・前後の字（¥・+）はそのまま。数えている間は箱の幅を最後の数の幅に留める。ふわっと上がる・順に出る部品の中なら、その部品と同じ時に数え始める |
| 下線が左から伸びる | 文字のリンクに `class="br-ul"`（下線の位置 `--br-ul-y`・太さ `--br-ul-h`） | 乗せたとき 0.3 秒で左から伸びる（ふだんは下線なし）。`::before` を使う＝押せる広さを `::before` で広げているリンクには付けない。上下に padding のあるリンクは `--br-ul-y` をその分上げる（padding 5px なら `3px`）。段 1 以下は乗せたら下線がすぐ出る |
| 指に連動する線・点 | 今までどおり `data-scrub`・`data-scrub-path`（段 1 から） | 段 0 では描き終えた形 |

```html
<!-- 写真がゆっくり動く＋覆いが左から開く（どちらも段 2 以上） -->
<a class="br-photo" href="…" data-par="0.12" data-clip="right"><img src="/assets/…" alt="…" loading="lazy"></a>

<!-- 動画の入れ物を動かす（枠に data-par・動かす物に data-par-in） -->
<div class="hm-door" data-par="0.14"><div class="hm-door__media" data-par-in><video …></video></div>…</div>

<!-- カードが順に出る（0.08 秒ずつ） -->
<div class="eb-cards" data-stagger="0.08"><article>…</article><article>…</article><article>…</article></div>

<!-- 数が増える（HTML は最後の数） -->
<p>現在、世界 <span data-count>51</span> の国と地域</p>

<!-- 段 3 だけの案（おすすめしない） -->
<figure data-clip="up" data-mo-lv="3">…</figure>
```

```css
/* ページの <style>（scoped）: 段 2 以上だけの動き（段 1 は 12/01 のまま）。html の所は :global() で包む。
   順に出る子の中の部品を、その子が出たあとに左から現す（--br-rv-d は親・--br-st-d は子に入っている） */
:global(html[data-mo2] .br-st.is-in) .eb-spec__v { animation: br-mo-wipe 0.6s var(--br-ease-io) calc(var(--br-rv-d, 0s) + var(--br-st-d, 0s) + 0.3s) backwards; }
/* ふわっと上がる部品（.reveal）が画面に入ったあとに、中の線を引く */
:global(html[data-mo2] .br-rv.is-in) .cp-route { animation: br-mo-line 1s var(--br-ease-io) calc(var(--br-rv-d, 0s) + 0.2s) backwards; transform-origin: 0 50%; }
/* is:global の style（ページの外枠のクラスを頭に）なら、そのまま */
html[data-mo3] .cp-page .cp-route { … }
```

- 重ねない: `data-clip`・`data-stagger` は、ふわっと上がる部品（`.reveal`）の中や、同じ部品の `reveal` と一緒に使わない（二重に動く。`data-stagger` だけは親の `reveal` の代わりになる）。`data-par` の写真に `transition: transform` を付けない（遅れて付いてくる）

- 使ってよい共通のキーフレーム（`skin.css`）: `br-mo-up`（下から 18px・薄い所から）・`br-mo-fade`（その場で薄く出る）・`br-mo-wipe`（左から右へ現れる・clip-path）・`br-mo-line`（線を引く・scale）・`br-x1-up`／`br-x1-fade`／`br-x1-floor`（床から上がる）。どれも終わりの値を書いていない＝部品のふだんの値へ戻る。`backwards` を付けて遅らせる
- 画面に入ったときの印: `SkinRuntime` が、下にある部品に `.br-rv`（ふわっと上がる）・`.br-st`（順に出る）を付け、画面に入ると `.is-in` を足す。そのとき部品に `br:in` の出来事を送る。同時に入った部品のずれは `--br-rv-d`、順に出る子の遅れは `--br-st-d`（子に入る）。読み込んだときに見えている区画の題には `.br-rise-now`
- 撮るとき: `brshot.js` の `@full` が `window.__brScrubDone()` を呼ぶ＝指に連動する線は描き終え、写真は真ん中（設計した切り取り）、覆いは開き、数は最後の数、画面に入ったとき1回の動き（CSS の transition と animation）は終わりまで進む。回り続ける動き（旗の帯）は止めない
- 同じ瞬間で止めて撮る: `brmotion.js`（`@line=<セレクタ>` は区画の題・`@hero` はトップの扉の題）。数が増える時計も Web Animations なので一緒に止まる。段を変えて撮るときは path に `?motion=n` を付ける（例 `"/?motion=1"`）
- 指に連動する部品（写真がゆっくり動く・覆いが開く）は、スクロールの位置で決まる＝`@top=<px>` で撮る（`@full` は描き終えた形）

## 4回目（12/04）: アプリの UI の部品

TAKE 12/03「全体的にもっとアプリの UI のように。遊び心はアプリ UI のような直感性。海外のイケてるベンチャーのアプリって感じ。ただし AI 感は出さないで」。設計は `~/brdesign_work/r4/design/20261203_app_ui_v4_spec.md`、部品の約束（props・出す HTML・状態のクラス）は `~/brdesign_work/r4/build/CONTRACT.md`。

### BEETLE RIDER だけの決まり（4回目から）

- 🔴 ベージュ・クリーム・紙の色を使わない。面は深い赤・墨・白・赤・ピンクと、沈んだ面 `--br-s-sunk`・上がった面 `--br-s-rise`・`--br-s-rise2`・ピンクの地の溝 `--br-s-sunk-ebike` だけ。例外は地図の陸の2色（EC と同じ色）で、地図の部品の中（RouteMap・HomeAccess・AccessMap と、その SVG）にだけ書く
- 地図は地を透過して、ページの地に直接置く（紙・枠・印のまわりの縁は無し）。海は塗らない
- 遊び心はアプリの操作で出す: 横の棚・切り替え・下から出る板・画面の下の予約の帯・押した手応え・地図の動き。紙・テープ・手書き・スタンプは使わない
- 12/04 の仕上げで外した物: 手書きの字体（Permanent Marker）とかすれた英字の字体（Rubik Dirt）の読み込みと変数、地図の印のまわりの縁（`m-halo`）と走る点（`m-rider`）の決まりと縁の幅の変数。上の表に残る `br-scrawl`・`br-dirt`・`m-halo`・`m-rider` の行は今は効かない（戻すときは git から）。BEETLE RUN の特設ページとその帯は、自分の中で字体を読むので変わらない
- 影・ぼかし・すりガラス・グラデーション・薄い 1px の線・丸い角は足さない（丸いのは板の上の左右の角・板のつまみ・地図の印・走る点・信号の灯・状態の点だけ）
- 数字は必ず `.br-num`（立った字）。斜体は英字の題だけ。日本語の題は立った字（`.br-d3--ja`・`.br-d4--ja`）
- 🔴 押す物の字の大きさを 12.5px などの半端にしない（字体の上がり下がりの丸めで、字が箱の中で 1〜2px 下がる。12/04 に画素で測った）。字の上下は「大文字の高さの真ん中が箱の真ん中」で 0.6px 以内

### ファイル

| ファイル | 中身 |
|---|---|
| `src/styles/r4.css` | 部品の形と動き（skin.css の次に読む）。字 `.br-d3`・`.br-d4`・`.br-num`・`.br-u`／棚とカード／切り替え／板／帯／行／選ぶチップ／灯る行／区画の題の kind／状態と動き |
| `src/components/R4Runtime.astro` | 動き。状態のクラスと data 属性を付けるだけ（`<SkinRuntime />` の次に置く）。動くと `<html>` に `r4-js` |
| `src/components/ui/Shelf.astro` | 横の棚。`kind`（fleet・dest・post・voice・photo）で1枚の幅が決まる。右の端に次の1枚がいつものぞく |
| `src/components/ui/Seg.astro` | 切り替え。`mode`（toggle・nav・jump）。溝の中を白い四角の目印がすべる |
| `src/components/ui/Sheet.astro` | 下から出る板（dialog）。開くボタンはページが `data-sheet-open="<id>"` で書く |
| `src/components/ui/Dock.astro` | 画面の下の予約の帯。CHOPPER の一覧・車両のページ・E-BIKE の3ページだけ |
| `SectionTitle.astro` の `kind` | speak（今のまま）・shelf・tool・map |

### 使い方（くわしい props と HTML は CONTRACT.md の d）

- 棚: `<Shelf kind="fleet" title=… total={数} label=… prevLabel=… nextLabel=…>` の中に `<li class="br-shelf__item">` を並べる。カードは `.br-tile`（写真 `.br-tile__ph`・名前 `h3.br-d4`・2行目 `.br-tile__l2`）。左右に余白の無い入れ物に置く。3つ以下で PC の幅に収まる物は `pcGrid`。1ページ4本まで
- 切り替え: `<Seg mode="toggle" label=… items={[…]} />`。手で書くときは入れ物に `class="br-seg" data-seg`、ボタンに `class="br-seg__b"`、最後に `<i class="br-seg__thumb" aria-hidden="true"></i>`。選んでいる印は `aria-pressed="true"`・`aria-current="page"`・`.is-on` のどれか。タブの役（role）は付けない
- 板: `<Sheet id=… title=… closeLabel=…>`。JS なしでは開かないので、ページは今の「＋」で開く形を残す
- 帯: `<Dock name=… price=… igUrl=… lang=…>` の中に、ページの今の予約のボタン（id・onclick はそのまま・class は `br-btn` と色だけ）。帯のあるページの余白と、左下の連絡のボタンを隠すのは r4.css がやる
- 行: 押せる行 `.br-row--act`（右の端に、何が起きるかの線のアイコン）・白い板の上の行 `.br-rows--ink`・値段の行 `.br-row--price`
- チップ: 選ぶチップ `<button class="br-chip br-chip--pick" aria-pressed>`（白い板の上は `br-chip--pick-ink` も）。並べる入れ物は `.br-chips`
- 灯る行: `<ul class="br-lines" data-lines>` の中に `<li class="br-line">`

### 動き（段 2 から。段 0・1・視差効果を減らす・JS なしは、全部が見えて読める形のまま）

| 何 | 値 |
|---|---|
| 押した手応え | 0.97 倍（カード 0.98・行 0.99）。沈む 0.09 秒・戻る 0.18 秒。`scale` で書く（部品の transform とぶつからない） |
| 切り替えの目印 | 0.2 秒 |
| 板 | 出る 0.32 秒・下がる 0.24 秒（スマホは下から・1024px 以上は右から）。段 1 は 0.15 秒で薄く出る |
| 棚 | 止まった1台だけ写真が明るい（0.25 秒・車両の棚だけ。ほかは写真に墨の幕 0.38・字は薄くしない）。カードを選んで左右の矢印キーを押すと、フォーカスも隣のカードへ移る。1ページで最初に画面に入った棚だけ、カードが左へ 28px 行って戻る（0.7 秒・1回） |
| 帯 | 下から 0.3 秒。予約の区画（`#plans`・`#galleryTrack`・`#planCards`）とフッターが見えている間は引っこむ |
| 灯る行 | 画面の真ん中に来た行だけ白（ほかは白の 50%）。0.25 秒 |

- R4Runtime が部品を動かし始めると `data-shelf-ready`・`data-seg-ready`・`data-dock-ready`・`data-lines-ready` が付く。CSS はこの印が付くまで「JS なしの形」で見せる（隠してから JS で出す形にしない）
- 撮るとき: `window.__brScrubDone()` の最後に、SkinRuntime が `document` へ `br:finish` を送る。R4Runtime・地図・絵はこれを聞いて終わりの形にする（`<html data-r4-done>`）。予約の帯だけは無理に出さない（その時のスクロールの位置の形のまま＝ページ全体の画像には写らない。帯を見るときは `@top=<px>`）
- スクロールのたびに layout を読まない（読むのは scrollLeft だけ）。勝手に繰り返す動き・SMIL は使わない

### 点検

```bash
python3 ~/brdesign_work/r4/night/tools/r4lint.py <key>          # 持ち場と決まり（🔴 0）
python3 ~/brdesign_tools/beigecheck.py ~/br-wt/r4-<key>         # ベージュ（地図の陸の2色のほか 0 件）
```

## EC の 11/30 の変更（そろえる）

- 区画の題の上の太い線は、題が画面に入ったとき1回、左から右へ引く（EC の x2。`skin.css` の 10。動きは「出た後」の側にだけ書く）
- トップの大きい題は、読み込みのとき1回、1行ずつ床の下から上がる（EC の h2。`skin.css` の 10b・トップの2枚の扉の題）
- 一覧への入口（VIEW ALL）は、PC では並びの右の端にそろえる（`.br-more-end`）
- 乗せた・押したときの地の色が、隣の部品のふだんの色と同じにならない（点検は `~/brdesign_tools/brhover.js`）
- YouTube の再生ボタンは普通の YouTube の形（`#FF0000` の角の丸い四角＋白い三角）。12/01 の時点で BEETLE RIDER のサイトに YouTube の動画・再生ボタンは無い。足すときはこの形で
- 数字で飾らない（拠点の数などの大きい数字の帯は作らない）。年などの根拠は小さな1行で添える

## 地図・絵（EC の描き方にそろえる）

- 陸は薄い色の面 `#E4DED3`＋墨の海岸の線・周りは `#E9E4DC` で外へ消える・国境と県境と点の地図は出さない
- 塗りつぶした赤い印は BEETLE RIDER の店（鎌倉）だけ。行き先は白い丸に墨の線 2px・数字は Barlow Condensed 700 の立った字
- 地名は海岸の線に掛からない所に・字の後ろを四角で抜かない・海の名前と方位記号と立体の影は足さない
- 深い赤の地の上では、地図は紙（`br-paper`）として置いてよい（BEETLE RUN の特設ページの材料）
- 地図の色は `global.css` の変数（`--color-map-land`・`--color-map-land-far`・`--color-map-sea`）。紙に載せるときは `.br-paper` に `--br-paper-bg: var(--color-map-sea)`（海は陸より明るい紙の色。クリームの紙だと陸と海の差が見えない）
- 県境は出さない: 陸の線（墨）を下に敷いて、同じ形の面を上から塗る（海に面した所だけ線が残る）。12/02 からは3つの地図とも、陸は EC の関東の地図（`kanto.svg`・Natural Earth 10m）の県の形を1つに溶かした本当の形（海岸の線は角を丸める・まわりはだ円で外へ消える）
- 地図は3つ。どれも絵はリポジトリの外の道具が書き、ページはそれを読むだけ（線の太さ・印・字の大きさはページに書かない）:

| 地図 | ページの部品 | 描き直す道具（リポジトリの外） | 重なりの点検 |
|---|---|---|---|
| トップの「60 MIN FROM TOKYO.」 | `src/components/home/HomeAccess.astro` が `src/components/home/home-map.svg` を `?raw` で読む（`hm-dm`）。PC（1024px 以上）は絵が紙いっぱいの高さ（`HomeAccess.astro` で svg の高さ 100%・陸は絵の上下にも描いてある＝紙の中で陸が横一直線に切れない。12/02 点検 R1-R1-03） | `~/brdesign_tools/maps/home/gen_home.py`（字の置き場所は `labels.json`・置き場所選びは `home_labels.js place`。外へ消えるだ円は `FADE_FAR`・`FADE_MAIN`、上下に描き足す陸は `EXT_Y`） | `home_labels.js check` |
| CHOPPER の「THE ROAD」 | `src/components/chopper/RouteMap.astro` の `MAP:START〜MAP:END` の間（`cp-dm`・スマホは同じ絵を狭く切り出す `data-vb-m`）。描く進みは `--pq`（`data-scrub-start` 1・`end` 0 に、RouteMap のスクリプトが `--p0`＝鎌倉の印が画面の下の端から画面の高さの 4% 上に来た所・`--p1`＝地図が画面の真ん中に来た所を入れ、CSS が `--pq` に読み替える）。段 2 は白い丸の印と番号を最初から見せる（名前と時間は道が着いたとき）。12/02 点検 R3-R3-01・R2-R2-07 | `~/brdesign_tools/maps/chopper/gen.py`（v11・陸は `maps/home/kanto.svg` から切り出す。読み上げの名前は `{ariaLabel}`＝日本語のページは日本語。12/01 の手で描いた版は `v10/`） | `check.js` |
| ACCESS の「東京から鎌倉の店まで」 | `src/components/info/AccessMap.astro` が `src/components/info/access-map.svg` を `?raw` で読む | `~/brdesign_tools/maps/access/gen_access.py` | `check_access.js` |

- どの道具も、試験の絵（`test.html`）の CSS はこのリポジトリの `global.css` と `skin.css` から読む

### 地図をそろえる回（12/01）で決めた作り

トップの地図・CHOPPER の行き先の地図・行き先のページ（箱根・富士・ナイトラン）の道の絵は、同じ部品と同じ値で描く。ページの側に線の太さ・印の大きさ・字の大きさを書かない。

| 何 | 書き方 | 値（global.css） |
|---|---|---|
| 地図の絵 | `<svg class="br-map …">`（暗い地の上は `br-map--dark`＝墨の線を白に） | |
| 陸 | `<g class="m-far" mask=…>`（まわり）と `<g mask=…>`（真ん中）の中に、同じ形を `m-coast`（線）→ `m-land`（面）の順で | 海岸の線 `--map-coast` 1.2px・まわり `--map-coast-far` 1px（墨の 34%） |
| 道 | `m-road`（墨）・主役の道だけ `m-main`（赤・指に合わせて伸びる） | `--map-road` 2px・`--map-main` 4px |
| 印 | 紙の色の縁 `m-halo` を先に全部 → `m-pin`（白い丸に墨の線）→ 鎌倉の店 `m-home`（赤）は縁 `m-halo m-halo--home`。線の上を走る点は `m-rider` | 半径 `--map-pin` 5.5px・`--map-home` 8.5px・線 `--map-pen` 2px・縁 `--map-halo` 2px |
| 字 | `<text>`（地名）・`m-l`（大きい: 鎌倉・東京）・`m-s`（小さい: 時間・道の名前・C1 の駅）・`m-red`（赤: 店の名前・赤い道の名前）。Barlow Condensed 700 の立った字・大文字。数字も時間も墨（灰色にしない） | `--map-fs` 16.6px・`--map-fs-l` 22.1px・`--map-fs-s` 14.3px |
| スマホ（767px 以下） | 印と字だけ少し小さく（両方の地図で同じ） | 字 13.5 / 18 / 12px・印 4.5 / 7px |

- 絵の1単位の大きさ: `<svg class="br-map">` の `--mu`（絵の1単位 ÷ 画面の 1px）を `SkinRuntime` の 4 が実際の幅から入れる＝絵の大きさが違っても、線・印・字は画面で同じ太さ・大きさ。ページの側には `--mu`（スクリプトが動かないときの値）と `--mu-max`（これより大きくしない＝地図が設計した幅より小さく写るときは字も絵と一緒に小さくなり、字の置き場所が崩れない）だけを書く
- 字の置き場所は、字がいちばん大きく写るとき（トップの地図はスマホ・幅 350px）に重ならない所を選ぶ（`home_labels.js place`）。直したら `home_labels.js check`／`check.js` で PC・スマホ・タブレットの重なりを数える
- 線のアイコン（道順・SNS・矢印・チェック・閉じる）は `<svg class="br-ico">`。線の太さは画面で `--br-pen-icon` 1.5px（EC の線のアイコンと同じ）＝出す大きさが違っても同じ太さ（`vector-effect: non-scaling-stroke`）。新しく線のアイコンを足すときも付ける

## まとめの回（12/01）で共通にした決まり

- 区画の題の太い線は、画面に入ったとき1回、左から右へ引く（`skin.css` の 10。SectionTitle を使えば自動。読み込んだときに見えている題は動かない）
- ページの上の題（`SectionTitle size="page"`）は線なしが既定（EC のページの上の題と同じ）。区画の題は線あり
- 題の下の1行（`.br-sec-sub`）は、題が短くても必ず題の下の行に（行いっぱいに取り、字の幅は 640px まで）。ページごとの手当ては要らない
- 白いボタン（`.br-btn--white`）に乗せると、地は白のまま字が赤（隣の赤いボタンと同じ色にしない）。E-BIKE のピンクの地（`.bg-ebike` の中）では墨の地に白い字
- 言語のボタンの選んでいない方に乗せると赤い地（選んでいる方の白と同じにしない）
- 開く・閉じる（FAQ など）は高さが伸びる動きを付けない（すぐ出る）
- 免許チェック（`IdpChecker`）を区画として並べるページは `size="section"`（となりの区画の題と同じ大きさ）。既定は脇役の `sub`

## 続きの回（12/01 b2b）で足した決まり

- 区画の題の中の線（太い線・遊び心 3 の赤いマーカー・E-BIKE の仕様の題の横の波）は、どれも「題が画面に入ったとき1回」。前は `SectionTitle` の `data-scrub` で指に連動していた
- トップの2枚の扉の題（E-BIKE・CHOPPER）は、読み込みのとき床の下から上がる（CHOPPER は 0.14 秒遅れ）。始まりの合図は `PageLoader` が付ける `html.br-ready`
- 日本語の語りの文は細い明朝（`.br-mt`）: トップの「NOT JUST A RENTAL.」の下の文（前は太い明朝）・「60 MIN FROM TOKYO.」の説明・行き先のページの場所の説明・`SectionTitle` の題の下の1行（日本語のとき自動）。予約のプランの説明・FAQ の答え・免許チェックの結果・カードの小さい字は今までの字（読みやすさが先）
- 一覧への入口の行は `.br-more-end`（PC では右の端）: レビューの「Google でレビューをすべて見る」・行き先の「FAQ をすべて見る」・JOURNAL の記事の終わりの「RIDE JOURNAL」・交通ルールの終わりの「FAQ へ」
- 道具（リポジトリの外）: 乗せたときの色の点検 `~/brdesign_tools/brhover.js`（全ページ・PC とスマホ・スマホのメニューの中は `BRHC_MENU=1`）／動きを同じ瞬間で止めて撮る `~/brdesign_tools/brmotion.js`（`@hero`＝トップの題・`@line=<セレクタ>`＝区画の題の線）

```bash
node ~/brdesign_tools/brhover.js http://localhost:<ポート> @all=dist 1440      # 乗せた・押した・キーボードで選んだときの色（印が出なければ 0 件）
node ~/brdesign_tools/brmotion.js http://localhost:<ポート> <出力> 1440 / @hero @t=300,1000
node ~/brdesign_tools/brmotion.js http://localhost:<ポート> <出力> 1440 / "@line=.br-sec-head:has(+ .hm-access)" @t=300,1000
```

## 別の目のレビューの直し（12/01 c）で決めたこと

- 紙・テープ・地図の紙・ポラロイドに影と光沢のグラデーションを付けない（地図の決まり「足さないもの: ドロップシャドウ」）。紙らしさは紙の地とテープだけ。傾き（-1.3〜0.9 度）は BEETLE RUN の材料として残した（TAKE が決めるまで）
- 手書きの一言（`.br-scrawl`）は今ある文から選ぶ（新しく作らない）。今あるのは: トップの扉＝ABOUT の入口の一言（`about.crossroads.*.sub`）・E-BIKE と FAQ の「before you ride.」（`ebike.faq.label`）・ACCESS の「bikes out front.」（ACCESS の文の言葉）
- 数字で飾らない: トップの「60」「5」の大きい数字の段は外した（同じ事実は題・文・帯にある）
- 予約のプランの説明は今までの字（細い明朝にしない）。日本語の短い文は `word-break: auto-phrase` で語の途中で割らない
- 右下の予約のボタン（`.br-book-float`）は、予約の区画（`#plans`・CHOPPER の一覧は `#galleryTrack`）が見えている間は `.is-away` で隠す（`SkinRuntime` の 5）
- E-BIKE のページだけ、右下の予約のボタンと左下の連絡のボタン（`ContactFloat` の `.cf-btn`）は、暗い所（ページの上の動画・墨の仕様のカード・交通ルールの墨の板・行き先の写真の下）の上にいる間 `.is-on-dark` で白い地に墨の字（`EbikePage` のスクリプト＝ボタンの真ん中の高さに 1px の帯を引く IntersectionObserver。12/02 点検 R2-R2-02 とまとめ直し）。ほかのページで同じことが要るときは、このスクリプトを `SkinRuntime` に移し、暗い所の印を共通の属性にする
- （12/02 でメニューの写真は無くなった＝`.is-warm` の仕掛けも無い）。スクロールの進み具合 `--page-p` は `.br-road` にだけ入れる
- 押せる所は 44px（見た目を変えずに `::before` で広げる）。キーボードの枠は字の色の四角い線 2px（`:focus-visible`）
- ページの中の説明は `{/* */}` で書く（`<!-- -->` は公開する HTML に残る）。BEETLE RUN の2つのファイルは触らない
- BEETLE RUN の特設ページは、共通の部品の変更で変わった所だけ `skin.css` の 13 で本番の見た目に戻す（ファイルは触らない）
- 車両のページの `<style>` は `is:global`（scoped だと予約のボタンに `data-astro-cid-…` が足される）

## 第三者の評価が挙げた崩れの直し（12/01 夕・r3）で決めたこと

- 日本語のページの段落（`p`・リスト・`dd`・引用）と FAQ の答えの箱は、言葉の切れ目で折る（`skin.css` の 2 の `:where(html[lang="ja"]) …`＝`word-break: auto-phrase`・`line-break: strict`・`overflow-wrap: anywhere`）。`<p>` の無い段落の箱（`set:html` の FAQ の答えなど）を新しく作ったら、このセレクタにクラスを足す
- `text-wrap: pretty` を句の折り返しと一緒に使わない（Chrome は pretty で最後の行を長くするとき、句の切れ目を守らない＝富士のページで「水の透／明度は別格。」になった）
- JOURNAL の記事の本文（`.jp-body`）は句で折らない（長い文だと行の右の端ががたがたになる・句の見分けの誤り「全体／像」）
- 2つ以上の文の短い説明を文ごとに折りたいときは、「。」までを `display: inline-block` の `<span>` に包む（言葉は変えない。トップの「2つの道」の `.hm-road__s`）
- フッターのリンクの列は、PC（901px 以上）では字の幅で1行・4つの列を左右の端に広げる。900px 以下は店の段が1列（ロゴと名前が上・4行が下）、リンクの列は2列（12/02 の組み）
- 車両のページの右下の予約のボタンは、右の端を本文の右の端にそろえる（`.cd-float`）。CHOPPER の一覧と E-BIKE の右下のボタンは今までどおり（写真いっぱいの上）
- CHOPPER の一覧の送りボタン（‹ ›）は本文の右の端、目盛りは1枚目の下
- 値段の「〜」（題の字体に無い字）は `.cd-plan__from`: 太い日本語の字で 0.6 倍・数字の高さの真ん中・数字と同じ傾き
- スマホのトップの扉（767px 以下）は、写真の上の暗い膜を題の高さまで濃くする（字に影は付けない）
- 語の途中の折れの点検: `node ~/brdesign_tools/brbreaks.js http://localhost:<ポート> 1440,1024,768,390 @all=dist`（漢字同士の句の切れ目も拾うので、出たものは目で見て決める）

## 土台の直し（12/02・3回目）

- 遊び心の既定を 1 に（`BaseLayout` の `data-play-default="1"`）。DEV の `?play=` の覚え方は `br_play2`（前の `br_play` の「2」を引きずらない）
- 動きの段（上の「動きの段」）と共通の動きの部品（`SkinRuntime`・`skin.css` の最後の「動き（12/02）」）
- 国の帯（`CountriesBar`）: 左の端は `.br-wrap` と同じ x（12/02 のまとめ。前は PC で本文より 20px 左＝1440px で 144・本文は 164）。スマホは字を左の端にそろえ、旗の帯だけ画面の端から端まで。HTML には最後の数（51・46・25）を書く（前は 0 を書いて JS が数えていた）。数えるのは共通の `data-count`（段 1 から・12/01 と同じ 1.2 秒）。日本語の「の国と地域 から」の間の空きを詰めた（言葉は同じ）
- 信頼の帯（`TrustBar`）: スマホで2行以上に折れたとき、行の終わり・行の頭に「／」がぶら下がっていた（「…レンタル ／」「／ E-BIKE: NO LICENSE」）。「／」は次の言葉と1つの塊にし、行の頭の「／」は隠す（「／」を全部出した形で折れ目を測り、その折れ目を留めてから隠す＝行き来しない）。PC の1行の見た目は同じ
- レビュー（`Reviews`）: 段 2 以上で、題の「5.0」が 0.0 から増える・レビューが1枚ずつ出る・星が左から灯る。遊び心 1 の形（上に点線・星・文・名前と出典を下にそろえる）はそのまま（撮って確かめた。紙とテープが無くても穴は空かない）
- 区画の題（`SectionTitle`）: 英字と明朝の中に、床から上がるための入れ物（`.br-rise-ln`＞`.br-rise-in`）を置いた。段 1 以下の見た目は前と同じ（ページの CSS で `.br-title__en` の字の大きさ・字体・折り返しを決めている所は、中の入れ物が受け継ぐ）
- 読み込みの幕（`PageLoader`）: 幕を上げ始めたとき、`<html>` に `.br-ready` を付けるのと同時に `document` へ `br:ready` を送る

## 3回目の点検の直し（12/02・共通の部品）

- 画面の高さ `--br-svh` は `html` の `clientHeight` で測る（`SkinRuntime` の 0。幅も `clientWidth` で見る）。`innerHeight` は、読み込みの途中で横にはみ出す部品があると、スマホの Chrome がページを縮めて見せる分だけ大きくなる（390px の画面で 453×979。字体を読み込む前の代わりの字体で、1行に留めた題が画面より広くなる）。前はトップの扉が 135px 高くなり、あとで入れ直されてページの長さが途中で変わっていた（スマホのトップを撮ると、フッターの下が 234px 空いた）
- 区画の題の横の明朝（`.br-title__jp`）も、言葉の切れ目で折る（`skin.css` の 2 のセレクタに足した。375px で「…のレビュ／ー」と折れていた）。題の下の1行（`.br-sec-sub`）は `p` なので、もとから入っている
- 浮かぶボタン（右下の予約 `.br-book-float`・左下の連絡 `.br-float`）に影を付けない（「影で浮かせない」）。スマホのメニューの板の左の薄い影は EC のメニューと同じ値なので残す
- 遊び心 3 の赤いマーカーの下: 英字の題の下を 0.22em あける（`skin.css` の 9b）。横の明朝が下の行に回ると、マーカーが明朝の頭に重なっていた（スマホのほとんどの題・PC の BEFORE YOU RIDE）。遊び心 1・2 は変わらない
- （DEV の切り替えの帯は 12/07 に外した）

## 3回目の点検の直しのまとめ直し（12/02）で決めたこと

- 写真の上の看板（縦書きの明朝）に影を付けない: E-BIKE の扉の「鎌倉散策」・行き先の3ページの「箱根」「富士」「首都高」。読みやすさは写真の側の膜で保つ（看板のある右上だけ、`::after` の膜に radial-gradient を足して少し濃く）
- 免許のチェックは、CHOPPER の一覧・車両のページ・行き先の3ページの5か所で同じ紙のカード（`chopper/LicenseCard`。区画は `<section class="br-sec" id="licenseCheck">`）。FAQ の CHOPPER のタブは読み物の列の中の1つのまま（`IdpChecker` の題つき）
- 日本語のページの読み上げの名前（`aria-label`・`alt`）は日本語: ヘッダーの三本線とメニュー（メニュー）・ナビ（主なページ）・言語のボタン（言語）・フッターのインスタの札（チョッパーのインスタグラム（@…））・国の帯の旗（アメリカの国旗 など。横に見えている英語の名前は変えない）・レビューの星（星5つ）・E-BIKE の行き先の「＋」（詳しく見る）。i18n の ja が英語のままの言葉は、部品の中に日本語を書く（i18n は変えない）
- フッターの Google マップのボタンにも `br-ext`（↗）。ACCESS のボタンと同じ
- トップの「Chopper Orgasm.」はスマホ（767px 以下）では1行に留めない（字体を読み込む前の代わりの字体で 432px になり、読み込みの最初に横へはみ出していた。読み込んだあとは1行に入る）

## 第三者の評価のあとの直し（12/02・3回目）で決めたこと

- トップの「NOT JUST A RENTAL.」の題の大きさの上限は 98px（`clamp(44px, 7.4vw, 98px) * var(--br-k)`・前は 104px）。字が上限に届く広い画面（1405px 以上）で3行目「CHOPPER ORGASM.」が左の列より広く、右の語りの文との間が 33px しかなかった（列の間は 58〜64px）。98px で間は 68px。1323px 以下は前と同じ
- JOURNAL の一覧の記事のマスは、写真・札の行・題・説明の4段を親の格子の段に合わせる（`grid-template-rows: subgrid`）＝横に並ぶ記事の説明の書き出しがそろう（副題のある記事とない記事で 25〜34px ずれていた）。段の間は記事の下の `margin`（親の縦の gap は 0）。記事のマスの中に段を足すときは、親の `grid-row: span 4` と `.ji-card__text` の `span 3` も直す
- JOURNAL の一覧は全部の記事が同じ大きさのカード（新しい順・PC 3列・タブレット 2列・スマホ 1列）。いちばん新しい記事を一番上に大きく置かない（TAKE 12/07「ジャーナルページは目玉を一番上に一番でっかく持ってこなくていいよ」。12/02 の幅いっぱいの1本・2つで1段・タブレットの横長の記事はやめた）。カードの題は、日本語は「、」「？」「！」までを inline-block のかたまり（`.ji-t`・乗せたときの下線は `text-decoration: inherit`）、英語は `text-wrap: balance`（最後の行に2〜3字や1語だけ落ちる・「E-／Bike」とハイフンで折れるのを防ぐ。日本語に balance を使うと「バイクに／乗れる？」と意味の切れ目でない所で折れる）
- 直さなかったもの（わざと）: フッターの FOLLOW THE RIDE の2つ目の箱が下がっているのは EC の「段々」（TAKE 11/30）。国の帯の数がページで違う（トップ 51・E-BIKE 46・CHOPPER 25）のは TAKE 11/03 の決め事（トップは合計・各ページはその乗り物のお客さん）

## 余白・幅・字と地図の色（12/08・5回目の土台）

TAKE 12/08「全ページ情報量が密集しすぎていて余裕がない」「下に行き過ぎていませんか？」「ただ背景を四角置いてドーンと載せているだけ」「地図の色味もECと同じにしてね」。
数と使い方の正は `~/brdesign_work/r6/ROOM.md`（変数は `src/styles/global.css`・クラスは `src/styles/skin.css` の 1）。

- 区切りの上と下は同じ広さ `--br-sec-y`（スマホ 64px・1440px で 104px・最大 112px）。前の `--br-sec-top`・`--br-sec-bottom` は同じ値を指す。詰めるときは上下とも `--br-sec-y-tight`
  - 🔴 6回目（12/08 夜）で詰めた: スマホ 56px・768〜1023px 64px・1024px から 80px（下の「6回目」の章）
- 中身の幅 `--br-maxw` は 1320px（中身 1224px）・左右 `--br-pad-x` は 22〜48px。EC（1200px）より広い＝BEETLE RIDER だけの決まり
- 題と中身 `--br-gap-title`・列の間 `--br-gap-col`・かたまりの間 `--br-gap-block`・カードの内側 `--br-card-pad`・本文 `--br-fs-body`（15/16px・行間 1.9）・注記 13px 以上・1行 `--br-measure`（36 字）。12px 未満の字は作らない
- 色の付いた四角い板に中身を載せて区切らない。地の上に直接組み、分けるのは余白と細い線（`.br-hair`）。面を付けるのは押せる物（ボタン・カード・入力）だけ
- 地図の色は `--map-sea`・`--map-land`・`--map-ink`・`--map-sub`・`--map-red`・`--map-on-sea` だけで決める（EC の地図と同じ値）。地名の字体は `--font-map`（League Gothic）。
  海の色の値を書くのは `--map-sea` の定義の1か所だけ。🔴 6回目（12/08 夜）から、海はいつも透過（`--map-sea: transparent`）・海の上の字と線は白。見比べ用の `?map=dark`・`?map=ec` は外した
- 出す前に測る: `node ~/brdesign_tools/roomcheck.js <元のURL> <幅> <path,…>`（区切りの上下の片寄り・12px 未満の字・色の板・20px 未満の印）

## 6回目（12/08 夜）で変わった決まり

TAKE 12/08 夜: よりアプリっぽいレイアウト・デザイン・動きに（EC の決まり「角丸なし・題の上の線」は必須でなくなった。字体・色・言葉は今のまま）。余白は今より少し詰める。地図の海は塗らず、ページの地と同化させる。
係が使う早見表（変数・部品・重なりの順・持ち主の係が書く物）は `~/brdesign_work/r7/ROOM7.md`。部品の props は `src/components/app/*.astro` の頭のコメント。

### 変わった決まり（前 → 今）

| 物 | 前（5回目まで） | 今（6回目） |
|---|---|---|
| 角 | どこも 0 | カード・写真・板 20px（`--app-r-card`）／入力の中の物 12px（`--app-r-ctl`）／ボタン・チップ・札・切り替え ピル（`--app-r-pill`）。この3つだけ。`@theme` の `--radius-*` は 0 のまま（戻すと Tailwind の `rounded-*` が一斉に丸くなる） |
| 区切りの題 | 上に太い線・明朝は英字の横 | 線なし（`<SectionTitle rule>` で出せる）・明朝は英字の下。大きさは `--app-fs-h2` の段。新しく組む所は `<AppHead>` でもよい（同じ大きさ） |
| ボタン | 四角（`.br-btn`） | ピル（`.br-btn` はクラスの名前のまま丸くなった）。新しく組む所は `<AppBtn>`。型は4つまで: 色の面のピル＋丸い矢印／線のピル／字＋丸い矢印（`<AppMore>`）／白い面のピル |
| 札 `.br-chip` | 四角 | ピル。カードの角にぴったり付けない（角から内側へ） |
| 区切りの上下 `--br-sec-y` | スマホ 64px・1440px 104px・最大 112px | スマホ 56px・768〜1023px 64px・1024px から 80px（上下同じ）。`--br-sec-y-tight` は 40〜56px |
| 区切りの中の2つ目の題の上 | 決まりなし | `--app-sec-y2`（スマホ 48px・1024px から 64px。`class="app-sec2"`） |
| 字の大きさ | 部品ごと | 段 `--app-fs-12`〜`--app-fs-30`（12・13・14・15・16・17・19・22・26・30）と題 `--app-fs-h1`・`h2`・`h2s`・`h3`・数字 `--app-fs-num`。段に無い px を書かない |
| 数字に付ける印 | 52px（スマホ 40px）ほか | `--app-ic-fact`（スマホ 34px・1024px から 38px。決まりはスマホ 32px 以上・PC 36px 以上） |
| 黒い面 | 部品ごとの色 | `--app-ink` の1つ |
| 地図の海 | `--map-sea` は明るい地（`?map=dark` で透過） | いつも透過（ページの地が海）。海の上の字と線は白（`--map-on-sea`・`--map-on-sea-sub`）。`?map=` の切り替えと `html[data-map]` は外した |
| 店までの時間 | ページに直書き | `src/data/travelTimes.ts`（東京駅から電車で 55分・鎌倉駅から徒歩 4分・出発の駅 6つ）。出発の場所の無い数字を置かない。車のデータは無い |
| 板の角 `--br-r-sheet` | 16px | 20px |
| ページの移り変わり | 毎回、読み込みの幕 | サイトの中の移動は、幕なしで入れ替わる（下の「動き」） |

変わらない物: 字体・色（深い赤・ピンク・赤）・言葉・ヘッダーの高さ（`--br-head-h` 68px）・中身の幅（`--br-maxw` 1320px）・影なし・透けるぼかしなし・飾りのグラデーションなし（写真の上の字を読むための暗がりだけ）・ベージュは地図の陸だけ・絵文字を印に使わない・ダッシュを書かない・BEETLE RUN のページ（前のまま）。

### ファイル

| 物 | 場所 |
|---|---|
| アプリの部品の CSS（変数 `--app-*`・クラス `.app-*`） | `src/styles/app.css`（読み込む順: global → skin → r4 → app） |
| 部品（24）と動かす側 | `src/components/app/`（`AppHead`・`AppBtn`・`AppMore`・`AppIbtn`・`AppIc`・`AppIcons`・`AppChips`・`AppChip`・`AppTag`・`AppSeg`・`AppFacts`・`AppKv`・`AppList`・`AppRow`・`AppAcc`・`AppQa`・`AppInput`・`AppSelect`・`AppCard`・`AppPhoto`・`AppShelf`・`AppSheet`・`AppTabs`・`AppBar`）と `AppRuntime.astro` |
| 店までの時間 | `src/data/travelTimes.ts` |
| 今ある部品（props・data 属性・id は前のまま） | `SectionTitle`・`ui/Seg`・`ui/Sheet`・`ui/Dock`・`ui/Shelf`・`ContactFloat`・`PageLoader` |

- 部品は `@layer components` の中＝ページの部品の中の `<style>` がいつも勝つ。状態と動きは layer の外
- `app.css` に置くのは、2つ以上の係のページに出る部品だけ。地図・帯の組み・トップの 60 MIN・ACCESS の駅を選ぶ部品・BEFORE YOU RIDE・免許のチェックは、持ち主の部品の中に書く
- 2つの係が使う組みの下地も `app.css`（17 章・12/09）: 最初の画面 `.app-hero`（/chopper/・/ebike/。高さは `--app-hero-h`）・2枚の写真 `.app-two`（トップ・ACCESS。中は `<AppPhoto stack={false}>`）・質問と横の列 `.app-faq`＋`.app-faq__side`（/chopper/・/faq/）。係ごとの形（`.app-hero--ebike`・`.app-faq--g`・`.app-faq--page` など）は持ち主の部品の中
- BEETLE RUN の特設ページ（`.brp`）の中は前のまま: `.br-btn`・`.br-chip` のピルは当てない（`skin.css` の 3 章の `.brp .br-btn`・`.brp .br-chip`。値は 5回目と同じ＝四角・13px 28px・17.48px）。免許のチェック（`IdpChecker`）が紙の中にも出るため

### ピンクの地（E-BIKE・交通ルール）

区切りに `class="app-pink"` を付けるか、今の `.bg-ebike` の区切りの中に置くだけで、中の `.app-*` の面と字の色が入れ替わる（上がった面 `#C43A63`・選んだ面 `#D2577B`・溝 `#971D42`・小さい字 `#F6D6DF`）。スマホの下のバーはピンクの区切りの外に置かれる＝E-BIKE のページのバーは `<AppBar pink>`（地は黒のまま・小さい字と丸い印の地がピンクの組）。書き方は深い赤のページと同じ。板・ヘッダー・フッターは、ピンクのページでも深い赤の組に戻る。

### ヘッダー・ページの中のタブ・下のバー

- ヘッダーの高さは `--br-head-h` だけで決める。タブ（`<AppTabs>`）は `top: var(--br-head-h)` に張り付く。スマホ（1023px まで）は、下へ送っている間ヘッダーが上に引っこみ（`html.app-hd-away`）、タブがいちばん上に来る
- 飛んだ先の止まる位置は `html:has(.app-tabs)` の `scroll-padding-top` だけ（区切りに `scroll-margin-top` を書かない）
- スマホの下のバー（`<AppBar>`）のあるページは、下にバーの高さの空きが入り、DM の浮きボタンは出ない。予約の帯（`ui/Dock`）とは1ページにどちらか1つ
- 重なりの順: 幕 200 ＞ 板 131 ＞ 板の後ろの暗がり 130 ＞ スマホのメニュー 121・その幕 120 ＞ ヘッダー 100 ＞ 予約の帯 90 ＞ DM の浮きボタン 85 ＞ 下のバー 60 ＞ ページの中のタブ 40

### 動き

- 押した物の返事（少し縮む）と、結果が替わる所（つまみがすべる・答えが出る・棚が送られる・板が出る）だけ。数字のタイル（`.app-fact`）は押せない物なので手応えを付けない
- ページの移り変わりは CSS だけ（`@view-transition { navigation: auto }`。Astro の ClientRouter は使わない＝計測・Bokun・各ページの script は今のまま）。ページ全体は 0.22 秒、名前を付けた物（`data-vt="chopper|ebike|shop"`・1ページに同じ名前は1つ）は 0.42 秒でつながる
- サイトの中から来たページは読み込みの幕を出さない（`<html data-insite>`）。直に開いた・読み込み直したときは今までどおり幕が出る。ブラウザが移り変わりを飛ばしたときも、今までどおり幕が出る
- 動きの段 0（`?motion=0`）と「視差効果を減らす」では、移り変わり・隠して待つ・数える・扉の動き・押した縮みをしない
- 撮るとき（`brshot.js` の `@full`）は `html.app-shot` が付き、張り付く物（タブ・バー）が流れの中に戻る

### 日本語の折れ

題（h1〜h4）と部品の字にも `word-break: auto-phrase; line-break: strict` を掛けた（Chrome だけ）。それでも折れる所は、折ってよい所で区切って `<span class="hm-nw">` に入れる（言葉は変えない）。

### 点検

```bash
python3 ~/brdesign_work/r7/tools/r7lint.py dist dist --ref ~/brdesign_work/r4/ref/dist_h0   # 🔴 0・Bokun のボタン 38 → 38
python3 ~/brdesign_tools/beigecheck.py . --dist                                              # 0
python3 ~/brdesign_tools/textcheck.py dist --owner <係の名前>                                # 🔴 0
node ~/brdesign_tools/appcheck.js <元のURL> <幅> <path,…>                                    # 角丸の種類・押した手応え・移り変わりの下地
node ~/brdesign_tools/roomcheck.js <元のURL> <幅> <path,…>                                   # 区切りの上下（56／64／80）
```

## 会社情報

- 12/02（H8）からフッターに運営会社の行（Company）は無い。フッターは店へのアクセスを兼ねた4行（住所・駅から・営業時間・電話）と Google マップのボタン。会社名は最後の行の「© 2026 OCEANBEETLE Inc.」
- 運営会社の表は ABOUT のいちばん下（文は i18n の `about.company.*`）と、規約のページの「運営」の行。中身は `03_COMPANY/Company_Profile_and_Brand.md` と EC の表記にある事実だけ（運営会社 OCEANBEETLE Inc.（オーシャンビートル有限会社）・法人設立 2000年・本社の住所・代表）。許可番号など元の資料に無いものは書かない

## 🔴 入れないもの（TAKE が EC でやめさせた）

- ボタン（CTA）とフッターを斜めにする・斜めの箱（札）を足す（`clip-path`・`skew` を押すものに付けない）
- 格子状の線（マスを線で囲う）・薄い 1px の灰色の線・丸い角（`rounded-*` を新しく書かない。小さい丸い点は可。🔴 6回目から、角丸は `--app-r-card`・`--app-r-ctl`・`--app-r-pill` を使った所だけ可＝数を直に書かない・`rounded-*` は今も書かない）
- 字間の広い小さな英字ラベル（`tracking-[0.2em]` の 11px など）・題の上の赤い小さな英字・「01 ——」の番号
- 灰色の小さい字（`text-white/40` など。小さい字は白か `var(--br-mute)`）
- 色の面を足す（頼まれていない帯・箱の地の色）
- 影で浮かせる（外へ落とす `box-shadow`・`text-shadow`。浮かぶボタンにも付けない。写真の上の字は写真の側の暗い膜で読ませる。線の代わりの `inset` の box-shadow は影ではないので可。例外はスマホのメニューの板の薄い影＝EC と同じ値）
- 倒れて起きる・折りたたみで出る・勝手に浮かぶ・跳ねる・背景で字が流れる動き
- ダッシュ「—」「–」「―」（文の中でも使わない）。i18n・microCMS・data の文にあるものは、出すときに `src/components/text/noDash.ts` の `noDash(文, lang)` を通す（12/02 のまとめで1か所に）: 数の範囲 → 英語「to」・日本語「〜」／「— 国を選択 —」のような飾り → 外す／文の中 → 英語は「: 」（次が and・but などなら「, 」・1つの文に2本なら両方「, 」）・日本語は「：」（2本なら「、」）。「題 — 副題」に分けて出すときは `splitDash`。set:html の文（タグ入り）にもそのまま使える。構造化データ・meta の題と説明・記事の本文（`src/content/journal`）には使わない（変えない決まり）。部品の中に書く字は、最初からダッシュを書かない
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
node ~/brdesign_tools/brshot.js http://localhost:<ポート> <出力フォルダ> 1440 "/?motion=0" @top=2400       # 動きの段を変えて（段ごとに出力フォルダを分ける。名前は path の ? より前で決まる）
```

- 道具が使う Chrome（`~/brdesign_tools/pp.js`）は、計測と広告の行き先（GA4・Google 広告・Meta・TikTok など）への通信を止める（12/02。localhost のページから本物の GA4 G-7BY8Q8C33D へ送っていた）。ブラウザ全体で名前を引けなくし、`google.com` の `/pagead`・`/ccm` などはパスで止める。gtag の関数はページの中で作られるので動く。閉じるときに止めた数を stderr に1行出す（漏れがあれば 🔴）
- `@full` は撮る間だけ transition を止める（Chrome がページ全体を撮るとき画面の大きさを一瞬変える＝flex-grow などの transition が途中の形で写っていた・12/02）

手を入れる前の本番の画面は `~/brdesign_shots/before/`（PC 1440・スマホ 390）。

DEV のプレビューを上げる（12/01 c から。本番には出ない・計測は止めた写し・Cloudflare の関数は上げない）:

```bash
python3 ~/brdesign_tools/deploy_preview_br.py ~/beetle-rider-ecalign design-ec-align   # → https://design-ec-align.beetle-rider.pages.dev/
python3 ~/brdesign_tools/compare_br.py ~/brdesign_shots/before <後の画面のフォルダ> <出力> --tag YYYYMMDD --crops ~/brdesign_tools/compare_br_crops_20261201.json   # 前（本番）と後（DEV）を並べた画像
```

変えないものの点検（本番と全ページを比べる。違いが無ければ終わりのコード 0）:

```bash
python3 ~/brdesign_tools/brdiff.py dist          # 題・説明・canonical・hreflang・構造化データの数と型・予約のボタンの数と data-src・gtag／fbq の ID・data-cv-*・data-lineqr・utm-tracker.js・外へのリンク
python3 ~/brdesign_tools/brdiff.py dist --refresh  # 本番を取り直す（取ったページは ~/brdesign_shots/prod_html/ に置く）
```
