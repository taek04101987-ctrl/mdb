# 開発学習記録（Markdownブログ）

Markdown ファイルを置くだけで記事ページが作られる、軽量な静的ブログです。
「WordPress の代わりになる、軽くて管理しやすいCMSがほしい」という依頼を想定し、静的サイト生成（SSG）で構築しました。

- **公開URL**：https://mdb-ruddy-seven.vercel.app/
- **学習記録**：[docs/learning-notes.md](docs/learning-notes.md)

## 主な機能

- `posts/` フォルダの `.md` ファイルを読み込み、記事一覧ページと記事ページを自動生成
- frontmatter（title / date / tags / description）を読み取り、記事カードとして表示
- コードブロックのシンタックスハイライト（ビルド時に色付けするため、ブラウザの負担なし）
- 記事の見出し（h2・h3）から目次（TOC）を自動生成し、クリックで見出しへジャンプ
- 記事ごとの SEO 用メタタグ（title・description）
- ダークモード対応

## 使用技術

| 分類 | 技術 |
|---|---|
| フレームワーク | Next.js 16（App Router / SSG） |
| 言語 | TypeScript |
| Markdown 処理 | gray-matter、remark、remark-gfm、remark-rehype、rehype-slug、rehype-stringify |
| シンタックスハイライト | Shiki（@shikijs/rehype） |
| スタイリング | Tailwind CSS 4、@tailwindcss/typography |
| ホスティング | Vercel |
| バージョン管理 | Git / GitHub |

## 成果

| 項目 | 結果 |
|---|---|
| `npm run build` | 記事5本で成功（全記事を静的HTMLとして生成） |
| Lighthouse（PageSpeed Insights / Mobile・Desktop） | Performance・Accessibility・Best Practices・SEO すべて **100** |

## ページ構成

| URL | 内容 |
|---|---|
| `/` | トップページ（最新記事3件） |
| `/posts` | 記事一覧（日付の新しい順） |
| `/posts/[slug]` | 記事ページ（slug は Markdown のファイル名） |

## ディレクトリ構成

```
app/
├── layout.tsx              全ページ共通の外枠（ヘッダー・メタタグ）
├── page.tsx                トップページ
├── globals.css             全体のスタイル
└── posts/
    ├── page.tsx            記事一覧
    └── [slug]/page.tsx     記事ページ
components/
├── Header.tsx              共通ヘッダー
├── PostCard.tsx            記事カード
└── TableOfContents.tsx     目次
lib/
├── posts.ts                記事ファイルの読み込み・frontmatter の解析
├── markdown.ts             Markdown → HTML 変換・目次の生成
└── site.ts                 サイト名・説明文
posts/                      記事（Markdown）
docs/learning-notes.md      開発の学習記録
```

## 記事の書き方

`posts/` フォルダに `.md` ファイルを追加します。ファイル名がそのまま URL になります。

```md
---
title: "記事のタイトル"
date: "2026-12-02"
tags: ["nextjs", "beginner"]
description: "検索結果に表示される説明文"
---

## 見出し

本文を書きます。
```

### 運用ルール

- **ファイル名（slug）**：半角の小文字英字・数字・ハイフンのみ（例：`my-first-post.md`）
- **tags**：半角の小文字英字・ハイフン、1記事に1〜3個。新しいタグを作る前に既存のタグで表せないか確認する
- **description**：省略した場合はサイトの説明文が使われる
- **見出し**：記事タイトルが h1 になるため、本文は `##`（h2）から使う

## セットアップ方法

### 必要なもの

- Node.js（v24 で動作確認）
- npm
- Git

### 手順

```bash
# リポジトリをコピーする
git clone https://github.com/taek04101987-ctrl/mdb.git
cd mdb

# 必要な部品をインストールする
npm install
```

## 起動方法

```bash
# 開発用サーバーを起動する（http://localhost:3000 で確認できます）
npm run dev

# 本番用にビルドする
npm run build

# ビルドしたものを手元で起動する
npm run start
```

## 公開（デプロイ）

GitHub の `main` ブランチに push すると、Vercel が自動でビルドし、公開サイトを更新します。
