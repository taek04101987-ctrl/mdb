// 目次（TOC）を表示する部品
// 見出しをクリックすると、記事の中のその見出しの位置へジャンプする

import type { TocItem } from "@/lib/markdown";

export default function TableOfContents({ toc }: { toc: TocItem[] }) {
  // 見出しがない記事では、目次を表示しない
  if (toc.length === 0) return null;

  return (
    <nav
      aria-label="目次"
      className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-800"
    >
      <p className="font-bold">目次</p>
      <ul className="mt-2 space-y-1 text-sm">
        {toc.map((item) => (
          // h3 の見出しは、h2 より右にずらして階層が分かるようにする
          <li key={item.id} className={item.depth === 3 ? "ml-4" : ""}>
            <a
              href={`#${item.id}`}
              className="text-zinc-600 hover:underline dark:text-zinc-400"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
