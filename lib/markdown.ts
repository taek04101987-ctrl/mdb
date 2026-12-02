// Markdown の本文を HTML に変換するための道具箱

import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";

// 目次（TOC）の1項目の「型（形）」
export type TocItem = {
  depth: number; // 見出しの階層（2 = h2、3 = h3）
  text: string; // 見出しの文字
  id: string; // ジャンプ先の名前（rehype-slug が付けた id）
};

// HTML の部品（見出し・段落・文字など）を表す、必要な部分だけの「型」
type HtmlNode = {
  type: string; // "element"（タグ）や "text"（文字）など
  tagName?: string; // "h2" や "p" などのタグ名
  properties?: { id?: unknown };
  value?: string; // 文字のときの中身
  children?: HtmlNode[]; // 中に入っている部品
};

// 部品の中に含まれる文字を、すべてつなげて返す
function getText(node: HtmlNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(getText).join("");
}

// 部品を上から順番にたどって、h2 と h3 の見出しを toc に集める
function collectHeadings(node: HtmlNode, toc: TocItem[]) {
  if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
    toc.push({
      depth: node.tagName === "h2" ? 2 : 3,
      text: getText(node),
      id: String(node.properties?.id ?? ""),
    });
  }
  // 中に入っている部品も同じようにたどる
  for (const child of node.children ?? []) {
    collectHeadings(child, toc);
  }
}

// 見出しを集める自作プラグイン（集めた結果は、渡された toc に入る）
function rehypeCollectToc(toc: TocItem[]) {
  return (tree: HtmlNode) => {
    collectHeadings(tree, toc);
  };
}

// Markdown の文字列を受け取り、HTML の文字列と目次を返す
export async function renderMarkdown(
  markdown: string,
): Promise<{ html: string; toc: TocItem[] }> {
  // 変換結果をキャッシュ（保存）しておき、ビルド時に作った結果をそのまま使う
  // → 同じ Markdown なら、何度呼んでも同じ結果になるので保存しておける
  "use cache";

  const toc: TocItem[] = [];

  const result = await remark() // ① Markdown を読み取る
    .use(remarkGfm) // ② 表（テーブル）などの書き方に対応させる
    .use(remarkRehype) // ③ Markdown の形から HTML の形に変換する
    .use(rehypeSlug) // ④ 見出しに id を付ける（目次からジャンプするため）
    .use(rehypeCollectToc, toc) // ⑤ 見出しを集めて目次を作る
    .use(rehypeShiki, {
      // ⑥ コードブロックに色を付ける（シンタックスハイライト）
      // ライトモード用とダークモード用の2つの配色を用意する
      themes: { light: "github-light", dark: "github-dark" },
    })
    .use(rehypeStringify) // ⑦ HTML の文字列として書き出す
    .process(markdown); // ここで実際に変換を実行する

  return { html: String(result), toc };
}
