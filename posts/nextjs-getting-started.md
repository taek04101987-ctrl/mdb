---
title: "Next.js入門：プロジェクトを作って動かすまで"
date: "2026-11-24"
tags: ["nextjs", "beginner"]
description: "Next.jsとは何かと、create-next-appでプロジェクトを作成して開発用サーバーで表示するまでの流れを、初心者向けにまとめました。"
---

Next.jsは、Webサイトを作るためのフレームワークです。この記事では、プロジェクトを作成して、ブラウザで表示するまでの流れをまとめます。

## Next.jsとは

Next.jsは、Reactをベースにしたフレームワークです。ページの作り方や表示の速さに関する仕組みが、最初から用意されています。

### 静的サイト生成（SSG）

SSGは、公開する前に全ページをHTMLとして作っておく方式です。アクセスのたびにページを組み立てる必要がないので、表示がとても速くなります。

### App Router

`app` フォルダの中にファイルを置くと、それがそのままページになる仕組みです。

## プロジェクトの作成

ターミナルで次のコマンドを実行します。

```bash
npx create-next-app@latest . --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm
```

## 開発用サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開くと、サンプルページが表示されます。

## まとめ

- Next.jsはWebサイトを作るためのフレームワーク
- `create-next-app` でひな形を作れる
- `npm run dev` で開発用サーバーが起動する
