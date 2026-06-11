import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "공분 (Gong-Boon) | 사이버 조선도파민 스트레스 해소",
  description: "한국 전통 한옥과 사이버펑크 네온이 결합된 극락 도파민 & 감정 해소 익명 피드. 스트레스를 깨뜨리고 던져버리세요!",
  openGraph: {
    title: "공분 (Gong-Boon) | 사이버 조선도파민 스트레스 해소",
    description: "한국 전통 한옥과 사이버펑크 네온이 결합된 극락 도파민 & 감정 해소 익명 피드.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
