// 사이트 설정 (환경변수 우선, 없으면 기본값)
export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || '개인 개발 블로그',
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    'Notion을 CMS로 활용한 개인 기술 블로그',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
}

// 페이지네이션 설정
export const POSTS_PER_PAGE = 12

// 카테고리 색상 매핑
export const CATEGORY_COLORS: Record<string, string> = {
  개발: 'blue',
  회고: 'green',
  튜토리얼: 'purple',
}
