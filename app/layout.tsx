import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Next.js 폰트 최적화
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

// 메타데이터 설정
export const metadata: Metadata = {
  title: {
    default: '개인 개발 블로그',
    template: '%s | 개인 개발 블로그',
  },
  description: 'Notion을 CMS로 활용한 개인 기술 블로그',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
