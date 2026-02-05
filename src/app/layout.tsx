import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI 재배 어시스턴트 - 시설원예 전문 상담',
  description:
    '토마토 재배에 관한 AI 상담, 이미지 분석, 병해충 진단을 지원하는 시설원예 전문 챗봇입니다.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
