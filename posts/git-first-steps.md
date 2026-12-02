---
title: "Gitの最初の一歩：変更履歴を記録する"
date: "2026-11-28"
tags: ["git", "beginner"]
description: "Gitの初期設定と、status・add・commitで変更履歴を記録する基本の流れを、初心者向けにまとめました。"
---

Gitは、ファイルの変更履歴を記録する道具です。ゲームのセーブのように、作業の区切りごとに記録を残せます。

## Gitでできること

- 作業の区切りごとに記録（コミット）を残せる
- 失敗したときに、前の状態に戻せる
- 「いつ・何を・なぜ変えたか」が分かる

## 初期設定

最初に、名前とメールアドレスを登録します。

```bash
git config --global user.name "your-name"
git config --global user.email "you@example.com"
```

### 設定の確認

```bash
git config --global user.name
```

## 基本の流れ

### 1. 変更を確認する

```bash
git status
```

### 2. 記録する準備をする

```bash
git add .
```

### 3. 記録する

```bash
git commit -m "記事を追加"
```

## まとめ

`status` で確認 → `add` で準備 → `commit` で記録、が基本の流れです。
