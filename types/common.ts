// Next.js 15 페이지 Props 타입 (params, searchParams는 Promise)
export type PageProps<T = Record<string, never>> = {
  params: Promise<T>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

// 레이아웃 Props 타입
export type LayoutProps = {
  children: React.ReactNode
}
