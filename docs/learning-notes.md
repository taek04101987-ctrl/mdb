# 学習記録（learning-notes）

Markdownブログ（静的サイト生成）の開発を通じて学んだことを記録する。

---

## 1. 使用する技術・ツール

| 道具 | 一言でいうと | 何に使うか |
|---|---|---|
| Node.js | JavaScriptをパソコン上で動かす土台 | Next.jsなどを動かす |
| npm | 部品（パッケージ）を取ってきて管理する道具 | Next.jsやgray-matterのインストール |
| Next.js | Webサイトを作るためのフレームワーク | ブログ本体を作る |
| TypeScript | 型チェック付きのJavaScript | ミスを実行前に見つける |
| gray-matter | Markdown先頭の frontmatter（title / date / tags）を読み取る部品 | 記事カードの表示 |
| remark | MarkdownをHTMLに変換する部品 | 記事本文の表示 |
| remark-gfm | 表（テーブル）などGitHub式のMarkdownに対応させるプラグイン | 記事内の表 |
| remark-rehype / rehype-stringify | Markdownの形→HTMLの形→HTMLの文字列に変換するプラグイン | 記事本文の表示 |
| rehype-slug | 見出しに自動で id を付けるプラグイン | 目次からのジャンプ |
| Shiki（@shikijs/rehype） | コードをVS Codeと同じ仕組みで色分けする部品 | シンタックスハイライト |
| Tailwind CSS | 見た目を簡単に整える道具 | ページのデザイン |
| @tailwindcss/typography | `prose` クラスで記事本文にまとめて見た目を付けるプラグイン | 見出し・リスト・表の見た目 |
| Git | ファイルの変更履歴を記録する道具 | 作業の保存・巻き戻し |
| GitHub | Gitの記録をネット上に置く場所 | コードの公開・ポートフォリオ |
| Vercel | サイトをネット上に公開するサービス | 誰でも見られるようにする |

---

## 2. 用語集

| 用語 | 意味 |
|---|---|
| ターミナル | 文字（コマンド）でパソコンに指示を出す画面 |
| コマンド | ターミナルに打ち込む命令文 |
| オプション | `--` や `-` で始まる、コマンドの細かい指定 |
| バージョン | ソフトの「版」。`v24.21.0` のように表す |
| パッケージ | 誰かが作って公開している便利な部品（プログラム） |
| フレームワーク | よく使う機能があらかじめ用意された「骨組み」 |
| プロジェクト | 1つのWebサイトを作るのに必要なファイル一式 |
| SSG（静的サイト生成） | 公開前に全ページをHTMLとして作っておく方式。表示が速い |
| コミット | Gitで変更履歴を「セーブ」すること |
| サーバー | Webページを届けるプログラム |
| 開発用サーバー | 作業中のサイトを自分のパソコンだけで確認する仮のサーバー |
| localhost | 「自分のパソコン」を表す特別なアドレス |
| ポート番号 | パソコンの中の「窓口の番号」（例：3000） |
| ログ | プログラムが残す作業記録。エラーの原因が書かれていることが多い |
| Markdown（.md） | `#` や `-` などの記号で文章の形を整える書き方 |
| frontmatter | Markdownの先頭に `---` で挟んで書く記事の情報欄（title / date / tags など） |
| slug | 記事ごとのURL用の短い名前。このブログではファイル名から `.md` を取ったもの |
| 配列 | `["a", "b"]` のように複数の値を並べたもの |
| 関数 | 材料を受け取り、決まった処理をして結果を返すひとまとまりの処理 |
| 型（type） | データの形の約束。間違いを実行前に見つけられる |
| コンポーネント | 画面の部品。一度作れば何度でも使い回せる |
| props | コンポーネントに渡すデータ |
| プラグイン | あとから機能を追加するための部品 |
| 動的ルート | `[slug]` のように `[ ]` で囲んだフォルダ。URLの一部を値として受け取れる |
| ビルド | 作ったプログラムを公開用の完成品に変換する作業 |
| キャッシュ | 処理の結果を保存しておき、使い回すこと |
| id / アンカー | ページ内の目印。`#○○` でその場所へジャンプできる |
| SEO / メタタグ | 検索結果で見つけてもらう工夫 / ページの情報を検索エンジンに伝えるタグ |
| ステージ | `git add` でセーブに含めるファイルを並べておく場所 |
| ブランチ | 作業の流れ（履歴の線）。本線の名前は `main` |
| リポジトリ | Gitで管理しているプロジェクトの保管庫（ローカル＝自分のPC、リモート＝GitHub） |
| push | パソコンのコミットをGitHubに送ること |
| デプロイ | 作ったものを本番環境（インターネット上）に配置して使える状態にすること |
| 本番環境 | 実際にインターネットで公開されている状態 |

---

## 3. 開発の流れ（実際に行った作業）

### ステップ1：ターミナルを開く
- VS Codeのメニュー「ターミナル」→「新しいターミナル」（`Ctrl` + `@`）
- `PS C:\Users\tae_k\Desktop\mdb>` の `PS` は PowerShell を使っているという意味
- `>` の左側は「今いるフォルダ」

### ステップ2〜4：必要なツールが入っているか確認
| コマンド | 意味 | 結果 |
|---|---|---|
| `node -v` | Node.jsのバージョンを表示 | v24.21.0 |
| `npm -v` | npmのバージョンを表示 | 11.19.0 |
| `git --version` | Gitのバージョンを表示 | 2.56.0 |

- ツールによって `-v` と `--version` のように書き方が違うことがある
- 「認識されません」というエラーが出たら、まだインストールされていないという意味

### ステップ5〜6：Gitの初期設定を確認
| コマンド | 意味 |
|---|---|
| `git config --global user.name` | 登録されている名前を表示 |
| `git config --global user.email` | 登録されているメールアドレスを表示 |

- `--global` は「パソコン全体の設定」という意味
- コミットのメールアドレスとGitHubアカウントのメールアドレスを同じにしておくと、GitHub上で自分のコミットとして表示される
- 何も表示されない場合は「未登録」。登録するには `git config --global user.name "名前"` のように値を付けて実行する

### ステップ7：Next.jsのプロジェクトを作成

```
npx create-next-app@latest . --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm
```

| 部分 | 意味 |
|---|---|
| `npx` | 部品をダウンロードして、すぐ1回だけ実行する |
| `create-next-app@latest` | Next.jsのひな形を作る道具の最新版 |
| `.` | 今いるフォルダに作る |
| `--ts` | TypeScriptを使う |
| `--tailwind` | Tailwindを入れる |
| `--eslint` | コードの書き間違いを見つける ESLint を入れる |
| `--app` | App Router（新しいページの作り方）を使う |
| `--no-src-dir` | `src` フォルダを作らない |
| `--import-alias "@/*"` | ファイルの場所を短く書ける設定 |
| `--use-npm` | 部品の管理にnpmを使う |

作られた主なファイル：

| ファイル・フォルダ | 役割 |
|---|---|
| `app/` | ページを置くフォルダ |
| `app/page.tsx` | トップページ（`/`） |
| `app/layout.tsx` | 全ページ共通の外枠 |
| `app/globals.css` | サイト全体の見た目の設定 |
| `public/` | 画像などを置くフォルダ |
| `package.json` | プロジェクトの説明書（部品の一覧・コマンド） |
| `node_modules/` | ダウンロードした部品の置き場所（触らない） |

- インストールされたバージョン：Next.js 16.4.6 / Tailwind CSS 4.3.3
- `create-next-app` がGitの記録開始と最初のコミットも自動で行ってくれた

### ステップ8：開発用サーバーを起動

```
npm run dev
```

- `npm run ○○` は `package.json` の `"scripts"` に登録されたコマンドを実行する
- `dev` の中身は `next dev`（開発用サーバーの起動）
- ブラウザで `http://localhost:3000` を開くとサイトが見られる
- `Network:` のアドレスを使うと、同じWi-Fiのスマホからも見られる
- サーバーは動き続けるので、ターミナルに `>` は戻ってこない（正常）
- 止めるときは `Ctrl` + `C`

---

## 3.5 設計で決めたこと（自分で判断した項目）

### URL設計
- 記事の詳細ページ：`/posts/[slug]`
- Markdownのファイル名がそのままslugになる（`posts/hello-world.md` → `/posts/hello-world`）
- **slugのルール：英語（小文字＋ハイフン）**
  - 使う文字は半角の小文字英字・数字・ハイフン（`-`）だけ
  - 単語の区切りはハイフン（例：`my-first-post`）
  - スペース・大文字・日本語は使わない
- 決めた理由
  - 実務で最も一般的な形
  - 日本語URLはコピー時に `%E5%85%A5...` のような読めない文字列になり、トラブルの元になる
  - 日付は frontmatter の `date` で管理できるので、URLに入れなくてよい
- URLは公開後に変えるとリンク切れ（404）やSEO評価のリセットが起きるので、最初に決めておくことが大切

### ページ構成
| URL | 内容 |
|---|---|
| `/` | トップページ（最新記事を数件表示） |
| `/posts` | 記事一覧ページ（全記事を表示） |
| `/posts/[slug]` | 記事の詳細ページ |

- 決めた理由
  - `/posts/○○` から `○○` を消して `/posts` を開いたとき、一覧が出るのが自然（何もないと404になる）
  - トップページで最新記事をすぐ読める
  - 記事カードを「部品」として作り、トップと一覧の両方で使い回す

### tags（タグ）の運用ルール
| 項目 | ルール | 理由 |
|---|---|---|
| ① タグの文字 | 英語の小文字＋ハイフン（例：`nextjs`、`web-design`） | slugとルールをそろえる。将来 `/tags/nextjs` のようにURLにそのまま使える |
| ② 1記事あたりの数 | 1〜3個 | 多すぎるとタグの意味が薄れる |
| ③ 新しいタグを作るとき | 既存のタグで表せないか先に確認する | 似たタグ（`Next.js` / `nextjs` / `ネクストJS`）が増えるのを防ぐ |
| ④ タグごとのページ | 今回は作らない（記事カードに表示するだけ） | 課題の要件は「カード表示」まで。まず要件を確実に満たす |

- ルールがないと、同じ意味のタグがプログラムからは別物に見えてしまい、まとめて探せなくなる
- 「まず要件を満たす → その後で追加機能」という順番が、作業範囲を広げすぎないために大切

### SEO用メタタグ
| 項目 | 決めた内容 |
|---|---|
| ① サイト名 | 開発学習記録 |
| ② サイトの説明文 | Next.jsとMarkdownでブログを作りながら、Web開発を基礎から学んだ記録です。 |
| ③ 記事ページのタイトル | `記事タイトル \| 開発学習記録` |
| ④ 記事ページの説明文 | frontmatter に `description` を書く。書き忘れたらサイトの説明文を使う |

- SEO：検索結果で見つけてもらいやすくする工夫
- メタタグ：ページには表示されない「何のページか」を検索エンジンやSNSに伝える情報（title・description）
- サイト名と説明文は `lib/site.ts` の1か所にまとめ、ヘッダーやメタタグから使い回す
- 決めた理由
  - `mdb` では検索結果で見た人に何のサイトか伝わらない
  - 「記事タイトル | サイト名」は実務で最も一般的な形
  - 本文から自動で作ると途中で文章が切れるなど不自然になるので、記事ごとに手で書く

---

## 3.6 ソースコードの構成と処理の流れ

### ファイル構成
```
mdb/
├── app/                        ページ（フォルダの場所 ＝ URL）
│   ├── layout.tsx              全ページ共通の外枠（ヘッダー・メタタグ）
│   ├── page.tsx                トップページ（/）最新3件
│   ├── globals.css             全体の見た目（Tailwind・typography・Shiki）
│   └── posts/
│       ├── page.tsx            記事一覧（/posts）
│       └── [slug]/page.tsx     記事の詳細（/posts/○○）
├── components/                 画面の部品
│   ├── Header.tsx              共通ヘッダー
│   ├── PostCard.tsx            記事カード（トップと一覧で使い回す）
│   └── TableOfContents.tsx     目次
├── lib/                        処理の道具箱
│   ├── posts.ts                .md を読み込み、frontmatter と本文に分ける（gray-matter）
│   ├── markdown.ts             本文を HTML と目次に変換する（remark / rehype / Shiki）
│   └── site.ts                 サイト名・説明文
├── posts/                      記事（.md）
└── docs/learning-notes.md      この学習記録
```

### 「データを作る係」と「表示する係」を分ける
- `lib/`：データを作る（ファイルを読む・変換する）
- `components/`：データを受け取って表示する
- `app/`：ページごとに、lib でデータを作り、components に渡す

### 記事一覧（/posts）の処理の流れ
```
app/posts/page.tsx
  → getAllPosts()（lib/posts.ts）
      → getPostSlugs()：posts フォルダの .md ファイル名から slug の一覧を作る
      → getPostBySlug(slug)：ファイルを読み、gray-matter で data と content に分ける
      → 日付の新しい順に並べる
  → posts.map(...) で記事の数だけ <PostCard> を表示
```

### 記事ページ（/posts/[slug]）の処理の流れ
```
【ビルド時】generateStaticParams() → slug の一覧を Next.js に伝える → 5記事分のHTMLを作る（SSG）

【表示】
PostPage（<Suspense> で囲む）
  → PostContent
      → await params で URL から slug を取り出す
      → slug が存在しなければ notFound()（404）
      → getPostBySlug(slug)（lib/posts.ts）
      → renderMarkdown(content)（lib/markdown.ts） → { html, toc }
      → <TableOfContents toc={toc} /> と本文の HTML を表示
generateMetadata() → 記事ごとの title・description を作る
```

### Markdown → HTML の「ベルトコンベア」（lib/markdown.ts）
```
remark()                    ① Markdown を読み取る
  .use(remarkGfm)           ② 表などに対応
  .use(remarkRehype)        ③ HTML の形に変換
  .use(rehypeSlug)          ④ 見出しに id を付ける
  .use(rehypeCollectToc)    ⑤ 見出しを集めて目次を作る（自作プラグイン）
  .use(rehypeShiki)         ⑥ コードブロックに色を付ける
  .use(rehypeStringify)     ⑦ HTML の文字列にする
```
- `.use(...)` を足すだけで機能を追加できる
- 順番が大事：rehype 系（HTML用）は ③ の後。目次は id を付けた ④ の後
- 自作プラグインでは、HTMLのツリー構造を「再帰」で中までたどって h2・h3 を集めている
- シンタックスハイライトは**ビルド時**に済ませるので、ブラウザに色付け用のプログラムを送らなくてよい（表示が速い）

---

## 3.7 公開までの流れ（Git → GitHub → Vercel）

### Gitでセーブする
| コマンド | 意味 |
|---|---|
| `git status` | 前回のセーブから何が変わったか確認する |
| `git add .` | すべての変更をステージに並べる（セーブの準備） |
| `git commit -m "メッセージ"` | セーブする。メッセージには「何をしたか」を具体的に書く |
| `git log --oneline` | セーブの履歴を1行ずつ表示する |

### GitHubに送る（初回だけの作業を含む）
| コマンド | 意味 |
|---|---|
| `git remote add origin https://github.com/taek04101987-ctrl/mdb.git` | 送り先を `origin` という名前で登録する（初回だけ） |
| `git remote -v` | 登録した送り先を確認する |
| `git branch -M main` | 本線の名前を `master` から `main` に変える（初回だけ） |
| `git push -u origin main` | GitHubに送る。`-u` で組み合わせを覚えさせる（初回だけ） |
| `git push` | 2回目以降はこれだけで送れる |

- GitHubでリポジトリを作るときは、README・.gitignore・license を追加しない（パソコン側と履歴がぶつかるため）
- `node_modules` や `.next` は `.gitignore` に書かれているので送られない

### Vercelで公開する
- VercelにGitHubでログイン → リポジトリを Import → Deploy
- Framework Preset が Next.js になっていれば、設定はそのままでよい
- 公開URL：https://mdb-ruddy-seven.vercel.app/
- GitHubに push するたびに、Vercelが自動でビルドして公開し直してくれる

### Lighthouse で性能を測る
| 測り方 | 測る場所 | Performance | TBT |
|---|---|---|---|
| Chromeの開発者ツール（F12 → Lighthouse） | 自分のパソコン（2スレッド） | 83 | 650ms |
| PageSpeed Insights（https://pagespeed.web.dev/） | Googleのサーバー | **100**（Mobile・Desktop） | 0ms |

- Accessibility・Best Practices・SEO はどちらも100
- 同じサイトでも、測る環境で点数が大きく変わる。TBT（プログラムの処理時間）はパソコンの処理能力に左右される
- 開発者ツールで測るときは、拡張機能の影響を避けるためシークレットウィンドウ（`Ctrl` + `Shift` + `N`）を使う
- 報告するときは、条件がそろった環境（PageSpeed Insights など）の結果と「どこで・どう測ったか」を伝える

---

## 4. 経験したエラーと解決方法

### エラー1：`create-next-app` 実行時に `npm error` が出た

**表示されたエラー**
```
npm error A complete log of this run can be found in: C:\Users\tae_k\AppData\Local\npm-cache\_logs\...-debug-0.log
```

**原因の調べ方**
- 表示された1行は「詳しいログはこのファイルにある」という案内
- ログファイルを開くと `error canceled`（キャンセルされた）と書かれていた

**原因**
- 最初の確認 `Ok to proceed? (y)` に正しく `y` と答えられず、キャンセル扱いになった
- 日本語入力（IME）がオンのままだと、`y` が全角 `ｙ` などになって認識されない

**解決方法**
- 日本語入力をオフ（半角英数）にしてから、同じコマンドを再実行した
- `(y)` は「Enterだけ押すと y を選んだことになる」という意味

**学んだこと**
- エラーが出たら、ログの `error ○○` の行が原因の手がかりになる
- ターミナルで `↑` キーを押すと、前に実行したコマンドを呼び出せる

---

### エラー2：詳細ページで `Route segment config "dynamicParams" is not compatible with nextConfig.cacheComponents`

**状況**
- 詳細ページ（`app/posts/[slug]/page.tsx`）に、「存在しない slug は404にする」ための `export const dynamicParams = false;` を書いたら、ページが500エラーになった

**原因**
- このプロジェクトの Next.js 16 では、`next.config.ts` で `cacheComponents: true` が有効になっている
- この設定のときは、`dynamicParams` という古い書き方が使えない
- AIの知識（学習データ）が古い書き方のままだった

**解決方法**
- `node_modules/next/dist/docs/` に入っている**そのバージョンの公式ドキュメント**を確認した
- `dynamicParams` を削除し、代わりにページの中で「slug が存在しなければ `notFound()` を呼ぶ」書き方に変えた

**学んだこと**
- フレームワークはバージョンアップで書き方が変わることがある
- AIが書いたコードでも、古い書き方が混ざることがある。**エラーメッセージ**と**使っているバージョンの公式ドキュメント**で確認するのが大切
- エラーメッセージには「何が原因で、どうすればいいか（Please remove it.）」が書かれていることが多い

---

### エラー3：`npm run build` で `encountered uncached or runtime data during prerendering`

**状況**
- `npm run dev` では問題なく表示できていたのに、`npm run build` でエラーになった
- エラーが起きたページ：`/posts/[slug]`（記事の詳細ページ）

**原因**
- このプロジェクトでは `next.config.ts` で `partialPrefetching: true`（Partial Prefetching）が有効になっている
- この設定のときは、URLの値（`params`）を読む部分を `<Suspense>` で囲む決まりがある
- 記事ページでは、`<Suspense>` の外で `await props.params` をしていた

**解決方法**
- ページを2つに分けた
  - `PostPage`：`<Suspense>` で囲むだけの外側
  - `PostContent`：`params` を読んで記事を表示する中身
- `<Suspense fallback={...}>` の fallback は「準備中に表示するもの」。ビルド時に記事は完成するので、5本の記事では実際には表示されない

### エラー4：`npm run build` で `encountered the unstable value Date.now()`

**状況**
- エラー3を直して再ビルドしたら、別のエラーが出た

**原因**
- 記事の変換処理（Shiki など部品の内部）で、現在時刻を取る `Date.now()` が使われていた
- 現在時刻は「実行するたびに変わる値」なので、そのままでは静的なHTMLにできない

**解決方法**
- `lib/markdown.ts` の `renderMarkdown` の先頭に `"use cache";` を追加した
- 「同じMarkdownなら、何度変換しても同じ結果になる」ので、ビルド時の変換結果を保存（キャッシュ）して使う

**学んだこと**
- `npm run dev` で動いても、`npm run build` で失敗することがある。ビルドの方がチェックが厳しい
- エラーは1つ直すと、次のエラーが見えてくることがある。1つずつ順番に直す
- エラーメッセージの `Ways to fix this:`（直し方）が、解決のヒントになる
- ビルド結果の記号：`○`（Static：静的ページ）、`◐`（Partial Prerender：一部をあとから表示）

### 警告1：`npm install -D @tailwindcss/typography` で脆弱性の警告が出た

**表示された警告**
```
To address all issues, run:
  npm audit fix
```

**調べ方**
- `npm audit` で詳しい内容を確認した
- 問題の部品：`postcss-selector-parser`（typography の中で使われている部品）、中程度（moderate）が2件
- 直すには `npm audit fix --force` が必要で、typography が古い 0.5.4 に戻る（breaking change＝破壊的変更）

**判断：今回は修正しない**
- この部品はビルド時に自分のCSSを読むときだけ使われ、公開サイトでは動かないので、外部から悪用されない
- 古い版に戻すと今のTailwind（v4）で動かなくなる可能性がある

**学んだこと**
- `npm audit` の警告は、中身を確認してから判断する
- `--force` を付けて言われるがままに実行すると、プロジェクトが壊れることがある

### 疑問：記事の見出し（h2 と h3）の大きさが同じに見えた

**原因**
- HTMLとしては `<h2>` `<h3>` と正しく階層になっていた
- Tailwind の **Preflight** が、ブラウザが最初から付ける見た目（見出しの大きさ、箇条書きの「・」など）をすべてリセットしている

**解決方法**
- Tailwind公式プラグイン `@tailwindcss/typography` をインストール
- `app/globals.css` に `@plugin "@tailwindcss/typography";` を追加
- 記事本文の `<div>` に `prose` クラスを付けた

**学んだこと**
- 「HTMLの構造」と「見た目」は別物。構造が正しくても、見た目が付いていないことがある
- Markdownから自動で作られたHTMLには、1つずつ className を付けられないので、`prose` でまとめて見た目を付ける

---

## 5. 便利な操作メモ

| 操作 | 内容 |
|---|---|
| `Ctrl` + `@` | VS Codeでターミナルを開く |
| `↑` キー | 前に実行したコマンドを呼び出す |
| `Ctrl` + `C` | 実行中の処理（サーバーなど）を止める |
| `Ctrl` + クリック | ターミナル内のURLをブラウザで開く |
| `半角/全角` キー | 日本語入力のオン・オフ切り替え |
| ターミナルの `+` ボタン | ターミナルを追加で開く（サーバー用とコマンド用に分けると便利） |
| `Ctrl` + `Shift` + `V` | VS Codeで Markdown のプレビューを表示 |
| `Ctrl` + `U` | ブラウザでページのソース（HTML）を表示 |
| `F12` | ブラウザの開発者ツールを開く |
