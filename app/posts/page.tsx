// 記事一覧ページ（URL：/posts）

import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

// このページのタイトル → 「記事一覧 | 開発学習記録」になる
export const metadata: Metadata = {
  title: "記事一覧",
};

export default function PostsPage() {
  // posts フォルダの全記事を、日付の新しい順で取得する
  const posts = getAllPosts();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">記事一覧</h1>

      {/* 記事の数だけ PostCard を並べる */}
      <div className="mt-8 flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </main>
  );
}
