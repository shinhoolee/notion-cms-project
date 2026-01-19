// Notion 데이터베이스 Post 타입 (README.md 기반)
export interface Post {
  id: string
  title: string
  slug: string
  category: string
  tags: string[]
  published: string
  status: 'draft' | 'published'
  description?: string
  cover?: string
}

// Phase 2에서 NotionBlock, NotionPage 타입 추가 예정
