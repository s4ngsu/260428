import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "삼흥산업 | 농업용 및 산업용 필름 제조",
  description:
    "삼흥산업은 농업용 및 산업용 폴리에틸렌 필름을 생산하는 제조 기업입니다. 대형 생산 대응과 안정적인 품질 관리를 바탕으로 현장 중심의 공급을 지원합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
