import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "오늘운동 왕십리점 | 7일 무통증 호흡 & 어깨 긴장 해제 챌린지",
  description:
    "약 복용 중이거나 6개월 이상 통증이 이어진 분들을 위한, 누워서 숨만 쉬며 신경계를 진정시키는 하루 5분 7일 챌린지",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-ivory text-charcoal antialiased">
        <main className="mx-auto min-h-screen w-full max-w-md bg-ivory shadow-[0_0_40px_rgba(44,48,46,0.06)]">
          {children}
        </main>
      </body>
    </html>
  );
}
