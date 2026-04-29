import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "패스온 — 공무원 9급 기출 문제풀이",
    template: "%s | 패스온",
  },
  description: "6년치 기출 5,840문항. 시험 모드, 자동 오답노트. 앱으로 손바닥 위에서.",
  keywords: ["공무원 9급", "기출 문제", "공무원 시험", "국가직 9급"],
  openGraph: {
    title: "패스온 — 공무원 9급 기출 문제풀이",
    description: "6년치 기출 5,840문항. 시험 모드와 오답노트로.",
    url: "https://passon.kr",
    siteName: "패스온",
    locale: "ko_KR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css"
        />
      </head>
      <body className="min-h-full bg-white text-ink font-sans">{children}</body>
    </html>
  );
}
