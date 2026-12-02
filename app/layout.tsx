import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// サイト全体のメタタグ（各ページで上書きしない限り、この内容が使われる）
export const metadata: Metadata = {
  title: {
    default: SITE_NAME, // ページ側でタイトルを決めていないときのタイトル
    template: `%s | ${SITE_NAME}`, // %s の部分に各ページのタイトルが入る
  },
  description: SITE_DESCRIPTION,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* 全ページ共通のヘッダー */}
        <Header />
        {/* 各ページの中身（page.tsx の内容）がここに入る */}
        {children}
      </body>
    </html>
  );
}
