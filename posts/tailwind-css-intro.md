---
title: "Tailwind CSSで見た目を整える"
date: "2026-11-30"
tags: ["tailwind", "css"]
description: "Tailwind CSSと普通のCSSの違い、よく使うクラス、Reactでの書き方をまとめました。"
---

Tailwind CSSは、HTMLに短い名前（クラス）を付けるだけで見た目を整えられる道具です。

## 普通のCSSとの違い

### 普通のCSS

CSSファイルに、見た目のルールを書きます。

```css
.card {
  padding: 16px;
  border-radius: 8px;
  background-color: white;
}
```

### Tailwind CSS

HTMLに直接クラスを書きます。

```html
<div class="p-4 rounded-lg bg-white">
  カードの中身
</div>
```

## よく使うクラス

| クラス | 意味 |
|---|---|
| `p-4` | 内側の余白 |
| `m-4` | 外側の余白 |
| `text-lg` | 文字を少し大きく |
| `font-bold` | 太字 |
| `rounded-lg` | 角を丸く |

## Reactでの書き方

Reactでは `class` ではなく `className` と書きます。

```tsx
export default function Card() {
  return <div className="p-4 rounded-lg bg-white">カードの中身</div>;
}
```
