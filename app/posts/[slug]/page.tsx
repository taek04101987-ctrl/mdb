// 記事の詳細ページ（URL：/posts/[slug]）

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SITE_DESCRIPTION } from "@/lib/site";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import { renderMarkdown } from "@/lib/markdown";
import TableOfContents from "@/components/TableOfContents";

// ビルド時に「どの slug のページを作るか」を Next.js に伝える
// → posts フォルダの記事の数だけ、HTML があらかじめ作られる（SSG）
export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

// 記事ごとのメタタグ（タイトル・説明文）を作る
export async function generateMetadata(
  props: PageProps<"/posts/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  if (!getPostSlugs().includes(slug)) return {};

  const post = getPostBySlug(slug);
  return {
    title: post.title, // → 「記事タイトル | 開発学習記録」になる
    // description を書き忘れた記事は、サイトの説明文を代わりに使う
    description: post.description ?? SITE_DESCRIPTION,
  };
}

// ページ本体：記事の中身（PostContent）を <Suspense> で囲む
// → Next.js 16 の仕組みでは、URL の値（params）を読む部分を
//   <Suspense> の中に入れる決まりになっている
export default function PostPage(props: PageProps<"/posts/[slug]">) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <Suspense fallback={<p className="text-zinc-500">読み込み中...</p>}>
        <PostContent params={props.params} />
      </Suspense>
    </main>
  );
}

// 記事の中身（URL から slug を取り出して、記事を表示する）
async function PostContent({
  params,
}: Pick<PageProps<"/posts/[slug]">, "params">) {
  // URL から slug を取り出す（例：/posts/git-first-steps → "git-first-steps"）
  const { slug } = await params;

  // 存在しない slug（例：/posts/abc）なら 404 ページを表示する
  if (!getPostSlugs().includes(slug)) {
    notFound();
  }

  // slug に対応する記事を読み込み、本文を HTML と目次に変換する
  const post = getPostBySlug(slug);
  const { html, toc } = await renderMarkdown(post.content);

  return (
    <article>
      {/* 記事の情報（frontmatter） */}
      <time dateTime={post.date} className="text-sm text-zinc-500">
        {post.date}
      </time>
      <h1 className="mt-1 text-3xl font-bold">{post.title}</h1>

      {/* 目次（記事の h2・h3 から自動生成） */}
      <div className="mt-8">
        <TableOfContents toc={toc} />
      </div>

      {/* 記事の本文（Markdown から変換した HTML） */}
      {/* prose：見出し・リスト・表などに読みやすい見た目をまとめて付ける */}
      <div
        className="prose prose-zinc mt-8 max-w-none dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </article>
  );
}
