// 全ページ共通のヘッダー（サイト名とメニュー）

import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-4">
        {/* サイト名（クリックするとトップページへ） */}
        <Link href="/" className="text-lg font-bold">
          {SITE_NAME}
        </Link>

        {/* メニュー */}
        <nav className="flex gap-4 text-sm">
          <Link href="/" className="hover:underline">
            ホーム
          </Link>
          <Link href="/posts" className="hover:underline">
            記事一覧
          </Link>
        </nav>
      </div>
    </header>
  );
}
