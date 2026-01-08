# PRD: 개인 개발 블로그

## 프로젝트 개요

### 프로젝트 정보
- **프로젝트명**: 개인 개발 블로그
- **버전**: 1.0.0
- **작성일**: 2026-01-08
- **프로젝트 타입**: 웹 애플리케이션 (블로그)

### 목적
Notion을 CMS(Content Management System)로 활용한 개인 기술 블로그 구축

### CMS 선택 이유
- Notion의 직관적인 에디터를 활용하여 편리한 글 작성 환경 제공
- Notion에서 글을 작성하면 자동으로 블로그에 반영되는 실시간 동기화
- 별도의 관리자 페이지 개발 불필요
- 모바일에서도 쉽게 콘텐츠 관리 가능

---

## 주요 기능

### 1. 블로그 글 목록 조회
- Notion 데이터베이스에서 발행된 글 목록 가져오기
- 최신순 정렬
- 페이지네이션 또는 무한 스크롤 (선택)
- 썸네일 이미지 표시 (옵션)

### 2. 개별 글 상세 페이지
- Notion 페이지 콘텐츠를 블로그 형식으로 렌더링
- 코드 블록 하이라이팅
- 이미지, 비디오 등 미디어 지원
- 작성일, 카테고리, 태그 메타데이터 표시

### 3. 카테고리별 필터링
- 카테고리 선택 시 해당 카테고리 글만 표시
- 카테고리 목록 사이드바 또는 상단 네비게이션

### 4. 검색 기능
- 제목 및 내용 기반 검색
- 실시간 검색 결과 표시
- 검색 결과 하이라이팅

### 5. 반응형 디자인
- 모바일, 태블릿, 데스크톱 대응
- 모바일 우선(Mobile-first) 접근
- 다크 모드 지원 (선택)

---

## 기술 스택

### Frontend
- **프레임워크**: Next.js 15 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **UI 컴포넌트**: shadcn/ui
- **아이콘**: Lucide React
- **빌드 도구**: Turbopack (Next.js 15 기본)

### CMS
- **Notion API**: @notionhq/client

### 배포
- **호스팅**: Vercel
- **도메인**: 커스텀 도메인 (선택)

### 기타
- **패키지 매니저**: npm / yarn / pnpm
- **코드 포맷터**: Prettier
- **린터**: ESLint

---

## Notion 데이터베이스 구조

### 데이터베이스 속성

| 속성명 | 타입 | 설명 | 필수 여부 |
|--------|------|------|-----------|
| Title | title | 글 제목 | ✅ 필수 |
| Category | select | 카테고리 (예: 개발, 회고, 튜토리얼) | ✅ 필수 |
| Tags | multi_select | 태그 (예: React, TypeScript, Next.js) | 선택 |
| Published | date | 발행일 | ✅ 필수 |
| Status | select | 상태 (초안, 발행됨) | ✅ 필수 |
| Slug | text | URL 슬러그 (선택, 없으면 자동 생성) | 선택 |
| Description | text | 글 요약 (메타 태그용) | 선택 |

### Status 옵션
- **초안**: Notion에는 있지만 블로그에 표시되지 않음
- **발행됨**: 블로그에 공개됨

### Content
- Notion 페이지의 본문 콘텐츠 (Blocks API로 가져옴)
- 지원 블록 타입:
  - 텍스트 (paragraph, heading)
  - 리스트 (bulleted, numbered)
  - 코드 블록
  - 이미지
  - 인용구 (quote)
  - Callout
  - Divider

---

## 화면 구성

### 1. 홈 페이지 (`/`)
- **레이아웃**:
  - 헤더 (로고, 네비게이션)
  - 최근 글 목록 (카드 형식)
  - 푸터
- **기능**:
  - 최신 글 5~10개 표시
  - 각 카드: 제목, 요약, 카테고리, 태그, 날짜
  - "더 보기" 버튼 (있을 경우)

### 2. 글 상세 페이지 (`/posts/[slug]`)
- **레이아웃**:
  - 헤더
  - 글 제목
  - 메타 정보 (작성일, 카테고리, 태그)
  - 본문 콘텐츠
  - 이전/다음 글 네비게이션 (선택)
  - 푸터
- **기능**:
  - Notion 블록을 HTML로 렌더링
  - 코드 하이라이팅
  - 목차 (TOC) 자동 생성 (선택)

### 3. 카테고리 페이지 (`/category/[category]`)
- **레이아웃**:
  - 헤더
  - 카테고리명
  - 해당 카테고리 글 목록
  - 푸터
- **기능**:
  - 선택된 카테고리 글만 필터링
  - 글 수 표시

### 4. 공통 컴포넌트
- **헤더**:
  - 로고 / 블로그 이름
  - 네비게이션 (홈, 카테고리, About)
  - 검색 버튼
- **푸터**:
  - 저작권 정보
  - 소셜 링크 (GitHub, LinkedIn 등)

---

## MVP (Minimum Viable Product) 범위

### Phase 1: 핵심 기능 (MVP)
1. ✅ Notion API 연동
   - API 키 설정
   - 데이터베이스 쿼리
   - 페이지 콘텐츠 가져오기

2. ✅ 글 목록 페이지
   - 발행된 글만 표시
   - 제목, 날짜, 카테고리 표시
   - 기본 스타일링

3. ✅ 글 상세 페이지
   - Notion 블록 렌더링 (텍스트, 제목, 코드)
   - 기본 레이아웃

4. ✅ 반응형 디자인
   - 모바일/데스크톱 대응
   - Tailwind CSS로 기본 스타일링

5. ✅ Vercel 배포
   - 자동 빌드 및 배포

### Phase 2: 추가 기능 (Post-MVP)
- 카테고리 필터링
- 검색 기능
- 페이지네이션
- 다크 모드
- 댓글 시스템 (utterances 등)
- RSS 피드
- SEO 최적화 (메타 태그, sitemap)
- 조회수 트래킹

---

## 구현 단계

### 1단계: 애플리케이션 골격 구축

#### 1.1 프로젝트 초기 설정
- [ ] Next.js 15 프로젝트 생성
  ```bash
  npx create-next-app@latest notion-blog --typescript --tailwind --app
  ```
- [ ] 필수 패키지 설치
  ```bash
  npm install @notionhq/client
  npm install -D @types/node
  ```
- [ ] shadcn/ui 설치
  ```bash
  npx shadcn-ui@latest init
  ```
- [ ] Lucide React 설치
  ```bash
  npm install lucide-react
  ```

#### 1.2 프로젝트 구조 설정
- [ ] 디렉토리 구조 생성
  ```
  ├── app/              # Next.js App Router
  ├── components/       # React 컴포넌트
  ├── lib/             # 유틸리티 및 API
  ├── types/           # TypeScript 타입
  └── public/          # 정적 파일
  ```
- [ ] 환경변수 설정
  - `.env.local` 생성
  - `.env.example` 템플릿 작성
- [ ] 기본 설정 파일
  - `next.config.js` 설정
  - `tailwind.config.ts` 커스터마이징
  - `tsconfig.json` 경로 별칭 설정

#### 1.3 레이아웃 골격 구성
- [ ] `app/layout.tsx` - 루트 레이아웃
  - HTML 구조
  - 메타데이터 기본 설정
  - 폰트 최적화 (Next.js Font)
- [ ] `app/globals.css` - 전역 스타일
  - Tailwind 기본 설정
  - CSS 변수 정의
  - 다크모드 준비 (선택)

---

### 2단계: 공통 모듈/컴포넌트 정의

#### 2.1 TypeScript 타입 시스템 구축
- [ ] `types/notion.ts` - Notion 관련 타입
  ```typescript
  interface Post {
    id: string;
    title: string;
    slug: string;
    category: string;
    tags: string[];
    published: string;
    status: 'draft' | 'published';
    description?: string;
    cover?: string;
  }

  interface NotionBlock {
    type: string;
    content: any;
  }
  ```
- [ ] `types/common.ts` - 공통 타입
  - 페이지 props 타입
  - 컴포넌트 props 타입

#### 2.2 공통 UI 컴포넌트
- [ ] Layout 컴포넌트
  - `components/layout/Header.tsx` - 네비게이션, 로고
  - `components/layout/Footer.tsx` - 저작권, 소셜 링크
  - `components/layout/Container.tsx` - 반응형 컨테이너

- [ ] shadcn/ui 컴포넌트 설치
  ```bash
  npx shadcn-ui@latest add card
  npx shadcn-ui@latest add button
  npx shadcn-ui@latest add badge
  ```

#### 2.3 유틸리티 함수
- [ ] `lib/utils.ts` - 공통 유틸리티
  - 날짜 포맷팅
  - 슬러그 생성
  - 텍스트 처리
- [ ] `lib/constants.ts` - 상수 정의
  - 사이트 메타데이터
  - 카테고리 색상 매핑

---

### 3단계: 공통 API 레이어 구축

#### 3.1 Notion API 설정
- [ ] Notion Integration 생성
  - https://www.notion.so/my-integrations 접속
  - API 키 발급
- [ ] Notion 데이터베이스 생성
  - Title, Category, Tags, Published, Status 속성 추가
  - 샘플 데이터 입력
- [ ] 데이터베이스를 Integration에 연결
- [ ] 환경변수 설정
  ```env
  NOTION_API_KEY=secret_xxx
  NOTION_DATABASE_ID=xxx
  ```

#### 3.2 Notion 클라이언트 초기화
- [ ] `lib/notion/client.ts` - Notion 클라이언트
  ```typescript
  import { Client } from '@notionhq/client';

  export const notion = new Client({
    auth: process.env.NOTION_API_KEY,
  });

  export const DATABASE_ID = process.env.NOTION_DATABASE_ID!;
  ```

#### 3.3 API 함수 레이어 구현
- [ ] `lib/notion/api.ts` - 데이터 fetching 함수
  - `getPosts()` - 전체 글 목록 조회
    - 필터링: Status = 'published'
    - 정렬: Published 날짜 기준 내림차순
  - `getPostBySlug(slug: string)` - 슬러그로 글 조회
  - `getPostContent(pageId: string)` - 페이지 콘텐츠 조회
  - `getCategories()` - 카테고리 목록 조회

- [ ] `lib/notion/parser.ts` - Notion 데이터 파싱
  - 데이터베이스 속성 → Post 타입 변환
  - Notion 블록 → 렌더링 가능한 구조로 변환

#### 3.4 캐싱 및 최적화
- [ ] Next.js fetch 캐싱 설정
  ```typescript
  export const revalidate = 60; // 60초마다 재검증
  ```
- [ ] 에러 처리 레이어
  - try-catch 래퍼
  - 에러 로깅

---

### 4단계: 개별 기능을 공통 기반 위에 구현

#### 4.1 홈 페이지 (글 목록)
- [ ] `app/page.tsx` 구현
  - `getPosts()` API 호출
  - 서버 컴포넌트로 구현
  - 메타데이터 설정

- [ ] `components/PostCard.tsx` - 글 카드 컴포넌트
  - 제목, 설명, 카테고리, 태그 표시
  - 썸네일 이미지 (있을 경우)
  - 작성일 표시
  - Tailwind CSS 스타일링

- [ ] `components/PostList.tsx` - 글 목록 컨테이너
  - Grid 레이아웃
  - 반응형 처리

#### 4.2 글 상세 페이지
- [ ] `app/posts/[slug]/page.tsx` - 동적 라우트
  - `getPostBySlug()` 로 글 데이터 조회
  - `getPostContent()` 로 콘텐츠 조회
  - `generateStaticParams()` 구현 (Static Generation)
  - 메타데이터 동적 생성

- [ ] `components/notion/NotionRenderer.tsx` - 블록 렌더러
  - Heading 블록 (h1, h2, h3)
  - Paragraph 블록
  - List 블록 (bulleted, numbered)
  - Code 블록 (하이라이팅)
  - Quote 블록
  - Callout 블록
  - Image 블록
  - Divider 블록

- [ ] `components/post/PostMeta.tsx` - 메타 정보 표시
  - 작성일, 카테고리, 태그
  - 공유 버튼 (선택)

#### 4.3 카테고리 페이지
- [ ] `app/category/[category]/page.tsx` - 카테고리별 필터링
  - URL 파라미터로 카테고리 추출
  - `getPosts({ category })` 필터링 조회
  - 글 목록 표시 (PostCard 재사용)

- [ ] `components/CategoryNav.tsx` - 카테고리 네비게이션
  - `getCategories()` 호출
  - 카테고리 목록 표시
  - 현재 카테고리 하이라이트

#### 4.4 스타일링 및 반응형
- [ ] 전체 레이아웃 스타일링
  - Tailwind CSS 유틸리티 클래스
  - shadcn/ui 컴포넌트 활용

- [ ] 반응형 디자인
  - 모바일 (< 640px)
  - 태블릿 (640px - 1024px)
  - 데스크톱 (> 1024px)

- [ ] 접근성 (a11y)
  - Semantic HTML
  - ARIA 속성
  - 키보드 네비게이션

#### 4.5 배포
- [ ] Vercel 배포 설정
  - GitHub 저장소 연결
  - 프로젝트 설정
  - 환경변수 추가 (NOTION_API_KEY, NOTION_DATABASE_ID)

- [ ] 빌드 및 배포
  - Production 빌드 테스트
  - 배포 확인
  - 도메인 연결 (선택)

#### 4.6 추가 기능 (Post-MVP)
- [ ] 검색 기능
  - 클라이언트 검색 또는 Algolia 연동
  - 검색 UI 컴포넌트

- [ ] 페이지네이션
  - 무한 스크롤 또는 페이지 번호

- [ ] 다크 모드
  - next-themes 패키지
  - 토글 버튼

- [ ] SEO 최적화
  - Sitemap 생성 (`app/sitemap.ts`)
  - robots.txt 설정 (`app/robots.ts`)
  - OG 이미지 생성

- [ ] Analytics
  - Google Analytics 또는 Vercel Analytics

- [ ] 댓글 시스템
  - utterances 또는 giscus 연동

---

## 디렉토리 구조

```
notion-blog/
├── app/
│   ├── layout.tsx              # 루트 레이아웃
│   ├── page.tsx                # 홈 페이지 (글 목록)
│   ├── posts/
│   │   └── [slug]/
│   │       └── page.tsx        # 글 상세 페이지
│   ├── category/
│   │   └── [category]/
│   │       └── page.tsx        # 카테고리 페이지
│   └── globals.css             # 전역 스타일
│
├── components/
│   ├── Header.tsx              # 헤더
│   ├── Footer.tsx              # 푸터
│   ├── PostCard.tsx            # 글 카드
│   ├── NotionRenderer.tsx      # Notion 블록 렌더러
│   └── ui/                     # shadcn/ui 컴포넌트
│
├── lib/
│   ├── notion.ts               # Notion 클라이언트
│   └── notion-api.ts           # Notion API 함수
│
├── types/
│   └── notion.ts               # TypeScript 타입 정의
│
├── public/
│   └── images/                 # 정적 이미지
│
├── .env.local                  # 환경변수 (git 제외)
├── .env.example                # 환경변수 예시
├── next.config.js              # Next.js 설정
├── tailwind.config.ts          # Tailwind 설정
├── tsconfig.json               # TypeScript 설정
└── package.json                # 의존성
```

---

## API 설계

### Notion API 함수

#### 1. `getPosts()`
- **설명**: 발행된 모든 글 목록 가져오기
- **파라미터**:
  - `filter` (선택): 카테고리, 태그 필터
  - `sort` (선택): 정렬 기준 (기본: 최신순)
- **반환**: `Post[]`

#### 2. `getPostBySlug(slug: string)`
- **설명**: 슬러그로 개별 글 가져오기
- **파라미터**:
  - `slug`: URL 슬러그
- **반환**: `Post | null`

#### 3. `getPostContent(pageId: string)`
- **설명**: Notion 페이지의 콘텐츠 블록 가져오기
- **파라미터**:
  - `pageId`: Notion 페이지 ID
- **반환**: `Block[]`

#### 4. `getCategories()`
- **설명**: 모든 카테고리 목록 가져오기
- **반환**: `string[]`

### TypeScript 타입

```typescript
interface Post {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  published: string;
  status: 'draft' | 'published';
  description?: string;
  cover?: string;
}

interface Block {
  type: string;
  content: any;
  // Notion block 구조에 따라 확장
}
```

---

## 성능 최적화

### 1. ISR (Incremental Static Regeneration)
- Next.js의 `revalidate` 옵션 활용
- 주기적으로 정적 페이지 재생성 (예: 60초마다)

```typescript
export const revalidate = 60; // 60초마다 재검증
```

### 2. 이미지 최적화
- Next.js Image 컴포넌트 사용
- Notion 이미지 프록시 또는 CDN 활용

### 3. 코드 스플리팅
- Next.js App Router의 자동 코드 스플리팅 활용
- 동적 import로 필요한 컴포넌트만 로드

### 4. 캐싱
- Notion API 응답 캐싱 (메모리 또는 Redis)
- Next.js의 fetch cache 활용

---

## SEO 최적화

### 1. 메타 태그
- 각 페이지별 title, description 설정
- Open Graph 태그 (소셜 공유용)
- Twitter Card

```typescript
export const metadata = {
  title: '글 제목',
  description: '글 요약',
  openGraph: {
    title: '글 제목',
    description: '글 요약',
    images: ['/og-image.jpg'],
  },
};
```

### 2. Sitemap
- `app/sitemap.ts` 생성
- 모든 글 URL 포함

### 3. robots.txt
- `app/robots.ts` 생성
- 크롤링 허용 설정

---

## 보안 고려사항

### 1. 환경변수 관리
- `.env.local`에 API 키 저장
- `.gitignore`에 `.env.local` 추가
- Vercel에서 환경변수 안전하게 관리

### 2. API 키 노출 방지
- 서버 컴포넌트에서만 Notion API 호출
- 클라이언트에 API 키 노출 금지

### 3. 입력 검증
- 사용자 입력 (검색어 등) 검증 및 새니타이징

---

## 성공 지표

### MVP 출시 기준
- ✅ Notion에서 글 작성 후 자동 반영 확인
- ✅ 글 목록 및 상세 페이지 정상 작동
- ✅ 모바일/데스크톱 반응형 확인
- ✅ Vercel 배포 성공
- ✅ 페이지 로딩 시간 3초 이내

### 향후 개선 목표
- 월간 방문자 수 목표 설정
- 페이지 로딩 시간 1초 이내
- Core Web Vitals 점수 90점 이상
- 검색 기능 활용률 측정

---

## 참고 자료

### Notion API
- [Notion API 공식 문서](https://developers.notion.com/)
- [@notionhq/client SDK](https://github.com/makenotion/notion-sdk-js)

### Next.js
- [Next.js 15 문서](https://nextjs.org/docs)
- [App Router 가이드](https://nextjs.org/docs/app)

### UI/Styling
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)

### 배포
- [Vercel 문서](https://vercel.com/docs)

---

## 변경 이력

| 날짜 | 버전 | 변경 내용 | 작성자 |
|------|------|-----------|--------|
| 2026-01-08 | 1.0.0 | 초안 작성 | - |

---

## 부록

### Notion 데이터베이스 템플릿

#### 샘플 데이터
| Title | Category | Tags | Published | Status |
|-------|----------|------|-----------|--------|
| Next.js 15 시작하기 | 튜토리얼 | Next.js, React | 2026-01-01 | 발행됨 |
| TypeScript 베스트 프랙티스 | 개발 | TypeScript, 팁 | 2026-01-05 | 발행됨 |
| 2025년 회고 | 회고 | 회고 | 2025-12-31 | 발행됨 |

### 환경변수 예시 (`.env.example`)

```env
# Notion
NOTION_API_KEY=secret_your_notion_api_key_here
NOTION_DATABASE_ID=your_database_id_here

# 선택 사항
NEXT_PUBLIC_SITE_URL=https://your-blog.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

**문서 종료**
