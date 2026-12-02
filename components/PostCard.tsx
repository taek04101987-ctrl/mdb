// 記事カード（1記事分の タイトル・日付・タグ を表示する部品）
// トップページ（/）と記事一覧ページ（/posts）の両方で使い回す

import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="rounded-lg border border-zinc-200 p-5 transition hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600">
      {/* 日付 */}
      <time dateTime={post.date} className="text-sm text-zinc-500">
        {post.date}
      </time>

      {/* タイトル（クリックすると詳細ページ /posts/[slug] へ移動） */}
      <h2 className="mt-1 text-lg font-bold">
        <Link href={`/posts/${post.slug}`} className="hover:underline">
          {post.title}
        </Link>
      </h2>

      {/* タグの一覧 */}
      <ul className="mt-3 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-zinc-100 px-3 py-0.5 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
          >
            #{tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
