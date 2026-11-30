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
| 動き（ふわっと上がる・指に連動）・地図の絵の1単位（`--mu`） | `src/components/SkinRuntime.astro` |
| 地図と線のアイコンの部品（`.br-map`・`.br-ico`） | `src/styles/skin.css` の 12（値は `global.css` の `--map-*`・`--br-pen-icon`） |
| トップの題が上がる動きの始まりの合図（`html.br-ready`） | `src/components/PageLoader.astro` |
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

## 幅・余白・ページの上の写真

- 幅は `class="br-wrap"`（最大 1200px・左右 `clamp(20px, 5vw, 44px)`）。区画の上下は `class="br-sec"`
- ヘッダーは流れの中（sticky）。ページの上に `pt-[66px]` などのすき間は要らない
- ページの上の大きい写真は `class="br-hero-h"`（画面の高さ − 上の帯 − ヘッダー）。`h-screen`・`100svh` をそのまま使わない

## 動き

- スクロールで出るのは「ふわっと上がる」だけ。今までどおり `class="reveal"` を付ける（最初から見えている部品は動かない。`reveal-delay-*` は効かない＝自動で 0.07 秒ずつずれる）
- 指（スクロール）に連動させたいとき: 部品に `data-scrub` を付けると `--p`（0〜1）が入る。CSS で `stroke-dashoffset: calc(1 - var(--p, 1))` などに使う。線の上を走らせたい点は `data-scrub-path="#線のid"`
- 区画の題（`SectionTitle`）の中の線は、指に連動させない。題が画面に入ったとき1回だけ引く（太い線＝EC の x2・遊び心 3 の赤いマーカー・題の横の手描きの線）。`SectionTitle` に `data-scrub` を付けない（12/01）
- トップの大きい題は、読み込みのとき1回、床の下から上がる（EC の h2）: `<h2 class="… br-x1-h"><span class="br-x1-ln" style="--l:1"><span class="br-x1-in">題</span></span></h2>`（`--l` は何行目か・0.14 秒ずつ遅れる）。読み込みの幕（`PageLoader`）が上がり始めるとき `<html>` に `.br-ready` が付き、そこから動く。トップの2枚の扉の題だけに使う（EC もトップの題だけ）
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
- 県境は出さない: 陸の線（墨）を下に敷いて、同じ形の面を上から塗る（海に面した所だけ線が残る）。作り方の見本はトップの地図（`HomePage.astro` の `hm-dm`）と CHOPPER の行き先の地図（`ChopperPage.astro` の `cp-dm`）
- 地図を描き直す道具（リポジトリの外）: トップ＝`~/brdesign_tools/maps/home/gen_home.py`（陸の形は EC の関東の地図 `kanto.svg`・字の置き場所は `labels.json`・置き場所選びと重なりの点検は `home_labels.js`）／CHOPPER＝`~/brdesign_tools/maps/chopper/gen.py`（重なりの点検は `check.js`）。どちらも試験の絵の CSS はこのリポジトリの `global.css` と `skin.css` から読む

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
- 閉じているメニューの写真は開くまで読み込まない（`.is-warm`・Header のスクリプト）。スクロールの進み具合 `--page-p` は `.br-road` にだけ入れる
- 押せる所は 44px（見た目を変えずに `::before` で広げる）。キーボードの枠は字の色の四角い線 2px（`:focus-visible`）
- ページの中の説明は `{/* */}` で書く（`<!-- -->` は公開する HTML に残る）。BEETLE RUN の2つのファイルは触らない
- BEETLE RUN の特設ページは、共通の部品の変更で変わった所だけ `skin.css` の 13 で本番の見た目に戻す（ファイルは触らない）
- 車両のページの `<style>` は `is:global`（scoped だと予約のボタンに `data-astro-cid-…` が足される）

## 第三者の評価が挙げた崩れの直し（12/01 夕・r3）で決めたこと

- 日本語のページの段落（`p`・リスト・`dd`・引用）と FAQ の答えの箱は、言葉の切れ目で折る（`skin.css` の 2 の `:where(html[lang="ja"]) …`＝`word-break: auto-phrase`・`line-break: strict`・`overflow-wrap: anywhere`）。`<p>` の無い段落の箱（`set:html` の FAQ の答えなど）を新しく作ったら、このセレクタにクラスを足す
- `text-wrap: pretty` を句の折り返しと一緒に使わない（Chrome は pretty で最後の行を長くするとき、句の切れ目を守らない＝富士のページで「水の透／明度は別格。」になった）
- JOURNAL の記事の本文（`.jp-body`）は句で折らない（長い文だと行の右の端ががたがたになる・句の見分けの誤り「全体／像」）
- 2つ以上の文の短い説明を文ごとに折りたいときは、「。」までを `display: inline-block` の `<span>` に包む（言葉は変えない。トップの「2つの道」の `.hm-road__s`）
- フッターのリンクの列は、PC（901px 以上）では字の幅で1行・4つの列を左右の端に広げる。901〜1100px はロゴの段が上、リンクの列が下
- 車両のページの右下の予約のボタンは、右の端を本文の右の端にそろえる（`.cd-float`）。CHOPPER の一覧と E-BIKE の右下のボタンは今までどおり（写真いっぱいの上）
- CHOPPER の一覧の送りボタン（‹ ›）は本文の右の端、目盛りは1枚目の下
- 値段の「〜」（題の字体に無い字）は `.cd-plan__from`: 太い日本語の字で 0.6 倍・数字の高さの真ん中・数字と同じ傾き
- スマホのトップの扉（767px 以下）は、写真の上の暗い膜を題の高さまで濃くする（字に影は付けない）
- 語の途中の折れの点検: `node ~/brdesign_tools/brbreaks.js http://localhost:<ポート> 1440,1024,768,390 @all=dist`（漢字同士の句の切れ目も拾うので、出たものは目で見て決める）

## 会社情報

- フッターの店の表のいちばん下に「Company」の行（運営会社の名前・押すと ABOUT の運営会社へ）。文は ABOUT の運営会社と同じ i18n（`about.company.*`）
- 足りない所（フッター・ABOUT）に、運営会社の行を足す。中身は `03_COMPANY/Company_Profile_and_Brand.md` と EC の表記にある事実だけ（運営会社 OCEANBEETLE Inc.（オーシャンビートル有限会社）・法人設立 2000年・本社の住所・代表）。許可番号など元の資料に無いものは書かない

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
