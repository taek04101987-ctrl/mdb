---
title: "Vercelでサイトを公開する流れ"
date: "2026-12-02"
tags: ["vercel", "github"]
description: "Git・GitHub・Vercelを連携して、Next.jsで作ったサイトをインターネットに公開するまでの流れをまとめました。"
---

Vercelは、作ったWebサイトをインターネット上に公開できるサービスです。Next.jsを作っている会社が運営しているので、Next.jsとの相性がとても良いです。

## 公開までの全体像

1. ソースコードをGitで記録する
2. GitHubにアップロードする
3. VercelとGitHubを連携する
4. 自動でビルドされ、公開される

## GitHubにアップロードする

```bash
git remote add origin https://github.com/your-name/your-repo.git
git push -u origin main
```

## Vercelと連携する

### プロジェクトの読み込み

VercelのサイトでGitHubのリポジトリを選ぶだけで、設定はほぼ自動で行われます。

### 自動デプロイ

GitHubに新しいコミットを送ると、Vercelが自動でサイトを更新してくれます。

## ビルドの確認

公開する前に、手元でビルドが通るか確認しておくと安心です。

```bash
npm run build
```

## まとめ

Git → GitHub → Vercel の順につながっていて、一度設定すれば、あとはコミットを送るだけでサイトが更新されます。
