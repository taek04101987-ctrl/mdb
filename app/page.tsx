// トップページ（URL：/）

import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

// トップページに表示する記事の数
const LATEST_POSTS_COUNT = 3;

export default function Home() {
  // 全記事（日付の新しい順）から、先頭の3件だけを取り出す
  const latestPosts = getAllPosts().slice(0, LATEST_POSTS_COUNT);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">最新の記事</h1>

      {/* 一覧ページと同じ PostCard を使い回す */}
      <div className="mt-8 flex flex-col gap-4">
        {latestPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {/* 全記事を見るためのリンク */}
      <p className="mt-8 text-right">
        <Link href="/posts" className="hover:underline">
          記事一覧を見る →
        </Link>
      </p>
    </main>
  );
}
