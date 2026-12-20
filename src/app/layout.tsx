import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { Sidebar } from "@/components/sidebar";
import "./globals.css";

const noto = Noto_Sans_KR({
  variable: "--font-noto",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "카톡 문안 스튜디오",
  description: "카카오 메시지 문안 자동화 대시보드",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${noto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-wrap bg-stone-100 text-neutral-900">
        <Sidebar />
        <main className="min-w-0 flex-[999_1_560px] p-8">{children}</main>
      </body>
    </html>
  );
}
