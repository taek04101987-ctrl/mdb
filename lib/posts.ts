// 記事（posts フォルダの .md ファイル）を読み込むための道具箱

import fs from "fs";
import path from "path";
import matter from "gray-matter";

// 記事ファイルが置いてあるフォルダの場所（プロジェクト直下の posts フォルダ）
const postsDirectory = path.join(process.cwd(), "posts");

// 記事カードに表示する情報の「型（形）」
export type PostMeta = {
  slug: string; // URLに使う名前（ファイル名から .md を取ったもの）
  title: string;
  date: string;
  tags: string[];
  description?: string; // 検索結果などに出る説明文（? は「書かなくてもよい」という意味）
};

// 記事1本分の情報（カード用の情報 ＋ 本文）
export type Post = PostMeta & {
  content: string; // Markdownの本文（まだHTMLに変換していない状態）
};

// すべての記事の slug を返す（例：["git-first-steps", "markdown-basics", ...]）
export function getPostSlugs(): string[] {
  return fs
    .readdirSync(postsDirectory) // フォルダの中のファイル名を一覧で取得
    .filter((fileName) => fileName.endsWith(".md")) // .md ファイルだけに絞る
    .map((fileName) => fileName.replace(/\.md$/, "")); // 末尾の .md を取り除く
}

// slug を受け取り、その記事1本を読み込んで返す
export function getPostBySlug(slug: string): Post {
  const filePath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, "utf8"); // ファイルの中身を文字列として読み込む

  // gray-matter で frontmatter（data）と本文（content）に分ける
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title,
    date: data.date,
    tags: data.tags ?? [], // tags が書かれていない記事は空の配列にする
    description: data.description,
    content,
  };
}

// すべての記事のカード用情報を、日付の新しい順に並べて返す
export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => {
      // 一覧では本文は使わないので、カード用の情報だけを取り出す
      const post = getPostBySlug(slug);
      return {
        slug: post.slug,
        title: post.title,
        date: post.date,
        tags: post.tags,
        description: post.description,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1)); // 日付が新しいものを先頭にする
}
