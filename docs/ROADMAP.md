# 개발 로드맵

이 문서는 Notion CMS 블로그 프로젝트의 단계별 개발 계획을 정의합니다.

**중요**: 각 Phase는 순차적으로 진행되어야 하며, 이전 Phase가 완료되어야 다음 Phase로 진행할 수 있습니다.

---

## Phase 1: 프로젝트 초기 설정 (골격)

> **목표**: 프로젝트의 기본 골격을 구축하고 개발 환경을 완전히 설정합니다.

### 1.1 프로젝트 기본 설정
- [x] Next.js 15 프로젝트 생성
- [x] TypeScript 설정
- [x] Tailwind CSS 설정
- [x] ESLint 설정
- [ ] Prettier 설정 및 `.prettierrc` 생성
- [ ] `.gitignore` 업데이트

### 1.2 필수 패키지 설치
- [ ] `@notionhq/client` 설치
- [ ] shadcn/ui 초기화
  ```bash
  npx shadcn-ui@latest init
  ```
- [ ] Lucide React 설치
  ```bash
  npm install lucide-react
  ```
- [ ] 기타 유틸리티 패키지
  - `date-fns` (날짜 포맷팅)
  - `react-syntax-highlighter` (코드 하이라이팅)

### 1.3 프로젝트 디렉토리 구조 생성
- [ ] `app/` 디렉토리 구조 설정
  - `app/layout.tsx`
  - `app/page.tsx`
  - `app/globals.css`
- [ ] `components/` 디렉토리 생성
  - `components/layout/`
  - `components/notion/`
  - `components/post/`
  - `components/ui/` (shadcn/ui)
- [ ] `lib/` 디렉토리 생성
  - `lib/notion/`
  - `lib/utils.ts`
  - `lib/constants.ts`
- [ ] `types/` 디렉토리 생성
  - `types/notion.ts`
  - `types/common.ts`

### 1.4 환경변수 및 설정 파일
- [ ] `.env.local` 생성 (`.env.example` 복사)
- [ ] `next.config.ts` 설정
  - 이미지 도메인 추가 (Notion 이미지)
  - 경로 별칭 설정
- [ ] `tailwind.config.ts` 커스터마이징
  - 커스텀 색상 정의
  - 다크모드 설정 (선택)
- [ ] `tsconfig.json` 경로 별칭 설정
  ```json
  {
    "compilerOptions": {
      "paths": {
        "@/*": ["./*"]
      }
    }
  }
  ```

### 1.5 기본 레이아웃 구성
- [ ] `app/layout.tsx` 루트 레이아웃 구현
  - HTML 구조
  - 메타데이터 기본 설정
  - Next.js Font 최적화 적용
- [ ] `app/globals.css` 전역 스타일 설정
  - Tailwind 기본 설정
  - CSS 변수 정의
  - 기본 타이포그래피

### 완료 조건
- [ ] 개발 서버가 정상적으로 실행됨 (`npm run dev`)
- [ ] 빌드가 성공함 (`npm run build`)
- [ ] 기본 페이지가 브라우저에 표시됨
- [ ] ESLint 에러 없음
- [ ] TypeScript 타입 체크 통과

---

## Phase 2: 공통 모듈 개발

> **목표**: 프로젝트 전체에서 사용할 공통 타입, 유틸리티, 컴포넌트를 개발합니다.

### 2.1 TypeScript 타입 시스템 구축

#### `types/notion.ts` - Notion 관련 타입
- [ ] `Post` 인터페이스 정의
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
  ```
- [ ] `NotionBlock` 타입 정의
- [ ] `NotionPage` 타입 정의
- [ ] Notion API 응답 타입 정의

#### `types/common.ts` - 공통 타입
- [ ] 페이지 Props 타입
- [ ] 컴포넌트 Props 타입
- [ ] 유틸리티 타입

### 2.2 유틸리티 함수 개발

#### `lib/utils.ts` - 공통 유틸리티
- [ ] `formatDate()` - 날짜 포맷팅
- [ ] `generateSlug()` - 슬러그 생성
- [ ] `truncateText()` - 텍스트 자르기
- [ ] `cn()` - className 병합 (shadcn/ui)

#### `lib/constants.ts` - 상수 정의
- [ ] 사이트 메타데이터
  ```typescript
  export const SITE_CONFIG = {
    name: '개인 개발 블로그',
    description: 'Notion을 CMS로 활용한 개인 기술 블로그',
    url: process.env.NEXT_PUBLIC_SITE_URL,
  };
  ```
- [ ] 카테고리 색상 매핑
- [ ] 페이지네이션 설정

### 2.3 Notion API 설정

#### Notion Integration 설정
- [ ] Notion Integration 생성
  - https://www.notion.so/my-integrations 접속
  - API 키 발급
- [ ] Notion 데이터베이스 생성
  - Title (title) - 필수
  - Category (select) - 필수
  - Tags (multi_select) - 선택
  - Published (date) - 필수
  - Status (select: 초안, 발행됨) - 필수
  - Slug (text) - 선택
  - Description (text) - 선택
- [ ] 데이터베이스를 Integration에 연결
- [ ] 샘플 데이터 3~5개 입력

#### `lib/notion/client.ts` - Notion 클라이언트
- [ ] Notion 클라이언트 초기화
  ```typescript
  import { Client } from '@notionhq/client';

  export const notion = new Client({
    auth: process.env.NOTION_API_KEY,
  });

  export const DATABASE_ID = process.env.NOTION_DATABASE_ID!;
  ```
- [ ] 환경변수 검증

### 2.4 Notion API 레이어 구현

#### `lib/notion/api.ts` - 데이터 fetching 함수
- [ ] `getPosts()` - 전체 글 목록 조회
  - Status = 'published' 필터링
  - Published 날짜 기준 내림차순 정렬
  - 에러 핸들링
- [ ] `getPostBySlug(slug: string)` - 슬러그로 글 조회
- [ ] `getPostContent(pageId: string)` - 페이지 콘텐츠 조회
- [ ] `getCategories()` - 카테고리 목록 조회

#### `lib/notion/parser.ts` - Notion 데이터 파싱
- [ ] 데이터베이스 속성 → `Post` 타입 변환
- [ ] Notion 블록 → 렌더링 가능한 구조로 변환
- [ ] 날짜, 태그, 카테고리 파싱

### 2.5 공통 UI 컴포넌트 개발

#### shadcn/ui 컴포넌트 설치
- [ ] `npx shadcn-ui@latest add card`
- [ ] `npx shadcn-ui@latest add button`
- [ ] `npx shadcn-ui@latest add badge`
- [ ] `npx shadcn-ui@latest add separator`

#### Layout 컴포넌트
- [ ] `components/layout/Header.tsx` - 헤더
  - 로고/블로그 이름
  - 네비게이션 (홈, 카테고리, About)
  - 검색 버튼 (UI만, 기능은 Phase 4)
- [ ] `components/layout/Footer.tsx` - 푸터
  - 저작권 정보
  - 소셜 링크 (GitHub, LinkedIn 등)
- [ ] `components/layout/Container.tsx` - 반응형 컨테이너
  - max-width 설정
  - padding 반응형

### 완료 조건
- [ ] 모든 타입이 정의되고 export됨
- [ ] Notion API 연결 테스트 성공
- [ ] `getPosts()` 호출 시 샘플 데이터 반환됨
- [ ] Header, Footer가 모든 페이지에 표시됨
- [ ] TypeScript 타입 체크 통과
- [ ] ESLint 에러 없음

---

## Phase 3: 핵심 기능 개발

> **목표**: MVP에 필요한 핵심 기능(글 목록, 글 상세)을 개발합니다.

### 3.1 홈 페이지 (글 목록)

#### `app/page.tsx` - 홈 페이지
- [ ] 서버 컴포넌트로 구현
- [ ] `getPosts()` API 호출
- [ ] 메타데이터 설정
  ```typescript
  export const metadata = {
    title: '홈',
    description: '개인 개발 블로그',
  };
  ```
- [ ] ISR 설정
  ```typescript
  export const revalidate = 60; // 60초마다 재검증
  ```

#### `components/post/PostCard.tsx` - 글 카드
- [ ] Props 타입 정의
- [ ] 카드 레이아웃 구현
  - 썸네일 이미지 (있을 경우)
  - 제목
  - 설명 (truncate)
  - 카테고리 (Badge)
  - 태그 (Badge)
  - 작성일
- [ ] 호버 효과
- [ ] 반응형 디자인
- [ ] 클릭 시 상세 페이지로 이동

#### `components/post/PostList.tsx` - 글 목록 컨테이너
- [ ] Grid 레이아웃 (반응형)
  - Mobile: 1열
  - Tablet: 2열
  - Desktop: 3열
- [ ] Empty state 처리 (글이 없을 때)

### 3.2 글 상세 페이지

#### `app/posts/[slug]/page.tsx` - 동적 라우트
- [ ] `getPostBySlug()` 호출하여 글 데이터 조회
- [ ] `getPostContent()` 호출하여 콘텐츠 조회
- [ ] `generateStaticParams()` 구현 (Static Generation)
  ```typescript
  export async function generateStaticParams() {
    const posts = await getPosts();
    return posts.map((post) => ({ slug: post.slug }));
  }
  ```
- [ ] 메타데이터 동적 생성
  ```typescript
  export async function generateMetadata({ params }) {
    const post = await getPostBySlug(params.slug);
    return {
      title: post.title,
      description: post.description,
    };
  }
  ```
- [ ] 404 처리 (존재하지 않는 글)

#### `components/post/PostMeta.tsx` - 메타 정보
- [ ] 작성일 표시
- [ ] 카테고리 Badge
- [ ] 태그 Badge 목록
- [ ] 읽기 시간 계산 (선택)

#### `components/notion/NotionRenderer.tsx` - 블록 렌더러
- [ ] Heading 블록 (h1, h2, h3)
  - ID 속성 추가 (앵커 링크용)
  - 스타일링
- [ ] Paragraph 블록
  - 텍스트 스타일 (bold, italic, code, link)
- [ ] List 블록
  - Bulleted list
  - Numbered list
  - Nested list 지원
- [ ] Code 블록
  - 언어별 하이라이팅 (`react-syntax-highlighter`)
  - 복사 버튼 (선택)
  - 라인 넘버 (선택)
- [ ] Quote 블록
  - 인용구 스타일
- [ ] Callout 블록
  - 아이콘 + 텍스트
  - 배경색
- [ ] Image 블록
  - Next.js Image 컴포넌트 사용
  - Caption 표시
  - 최적화 설정
- [ ] Divider 블록
  - 구분선

### 3.3 스타일링 및 반응형

#### 전체 레이아웃 스타일링
- [ ] Typography 스타일 정의
  - Heading 스타일
  - 본문 스타일
  - 링크 스타일
- [ ] 색상 테마 적용
  - Primary, Secondary 색상
  - Gray scale
- [ ] Spacing 시스템 적용

#### 반응형 디자인
- [ ] Mobile (< 640px)
  - 1열 레이아웃
  - 적절한 padding/margin
- [ ] Tablet (640px - 1024px)
  - 2열 레이아웃
- [ ] Desktop (> 1024px)
  - 3열 레이아웃
  - max-width 1280px

#### 접근성 (a11y)
- [ ] Semantic HTML 사용
- [ ] ARIA 속성 추가 (필요한 경우)
- [ ] 키보드 네비게이션 지원
- [ ] Alt 텍스트 (이미지)

### 3.4 로컬 테스트

- [ ] 홈 페이지에서 글 목록 표시 확인
- [ ] 글 카드 클릭 시 상세 페이지 이동 확인
- [ ] 글 상세 페이지에서 모든 블록 타입 렌더링 확인
- [ ] 반응형 디자인 테스트 (mobile, tablet, desktop)
- [ ] 404 페이지 테스트
- [ ] 빌드 테스트 (`npm run build`)

### 완료 조건
- [ ] 홈 페이지에서 발행된 글 목록이 표시됨
- [ ] 글 카드가 올바르게 렌더링됨
- [ ] 글 상세 페이지에서 모든 블록이 올바르게 렌더링됨
- [ ] 코드 블록이 하이라이팅됨
- [ ] 반응형 디자인이 모든 디바이스에서 작동함
- [ ] 빌드 에러 없음
- [ ] TypeScript 타입 체크 통과

---

## Phase 4: 추가 기능 개발

> **목표**: MVP 이후 사용자 경험을 향상시키는 추가 기능을 개발합니다.

### 4.1 카테고리 필터링

#### `app/category/[category]/page.tsx` - 카테고리 페이지
- [ ] 동적 라우트 구현
- [ ] URL 파라미터로 카테고리 추출
- [ ] `getPosts({ category })` 필터링 조회
- [ ] 글 목록 표시 (PostCard 재사용)
- [ ] 메타데이터 설정
- [ ] `generateStaticParams()` 구현

#### `components/category/CategoryNav.tsx` - 카테고리 네비게이션
- [ ] `getCategories()` 호출
- [ ] 카테고리 목록 표시
- [ ] 현재 카테고리 하이라이트
- [ ] 글 개수 표시 (선택)
- [ ] 반응형 (모바일: 드롭다운, 데스크톱: 가로 목록)

#### 카테고리 UI 통합
- [ ] Header에 카테고리 네비게이션 추가
- [ ] 홈 페이지에 카테고리 필터 추가 (선택)

### 4.2 검색 기능

#### `components/search/SearchBar.tsx` - 검색 UI
- [ ] 검색 입력 필드
- [ ] 검색 아이콘 (Lucide)
- [ ] 실시간 검색 결과 표시 (드롭다운)
- [ ] 검색어 하이라이팅
- [ ] 키보드 단축키 지원 (Cmd/Ctrl + K)

#### 검색 로직
- [ ] 클라이언트 사이드 검색 구현
  - 제목 검색
  - 설명 검색
  - 태그 검색
- [ ] 검색 결과 정렬 (관련성 순)
- [ ] Empty state 처리

#### `app/search/page.tsx` - 검색 결과 페이지 (선택)
- [ ] 쿼리 파라미터로 검색어 받기
- [ ] 검색 결과 표시
- [ ] 검색어 하이라이팅

### 4.3 페이지네이션 또는 무한 스크롤

#### 옵션 1: 페이지네이션
- [ ] `components/pagination/Pagination.tsx` 구현
- [ ] 페이지 번호 계산
- [ ] 이전/다음 버튼
- [ ] 페이지 번호 버튼
- [ ] URL 쿼리 파라미터 연동

#### 옵션 2: 무한 스크롤 (선택)
- [ ] Intersection Observer 사용
- [ ] 로딩 인디케이터
- [ ] 마지막 페이지 처리

### 4.4 다크 모드 (선택)

#### 다크 모드 설정
- [ ] `next-themes` 패키지 설치
  ```bash
  npm install next-themes
  ```
- [ ] `app/providers.tsx` 생성 (ThemeProvider)
- [ ] `app/layout.tsx`에 Provider 적용

#### 다크 모드 토글
- [ ] `components/theme/ThemeToggle.tsx` 구현
- [ ] 토글 버튼 (아이콘: Sun/Moon)
- [ ] Header에 토글 버튼 추가

#### 다크 모드 스타일
- [ ] Tailwind CSS 다크 모드 클래스 적용
- [ ] 색상 변수 정의 (`globals.css`)
- [ ] 모든 컴포넌트에 다크 모드 스타일 적용

### 4.5 이전/다음 글 네비게이션 (선택)

#### `components/post/PostNavigation.tsx`
- [ ] 이전 글 링크
- [ ] 다음 글 링크
- [ ] 글 제목 표시
- [ ] 호버 효과

#### 로직 구현
- [ ] `getPreviousPost(currentSlug)` 함수
- [ ] `getNextPost(currentSlug)` 함수
- [ ] Published 날짜 기준 정렬

### 완료 조건
- [ ] 카테고리 페이지가 정상 작동함
- [ ] 검색 기능이 정상 작동함
- [ ] 페이지네이션 또는 무한 스크롤이 구현됨
- [ ] 다크 모드가 구현됨 (선택)
- [ ] 모든 기능이 반응형으로 작동함

---

## Phase 5: 최적화 및 배포

> **목표**: 성능 최적화, SEO 최적화, 배포를 완료합니다.

### 5.1 성능 최적화

#### 이미지 최적화
- [ ] Next.js Image 컴포넌트 사용 확인
- [ ] 이미지 크기 최적화
- [ ] Lazy loading 적용
- [ ] Placeholder 설정 (blur)

#### 캐싱 전략
- [ ] ISR 설정 확인 및 조정
- [ ] `fetch` 캐싱 옵션 최적화
- [ ] 정적 페이지 생성 최대화

#### 코드 최적화
- [ ] 불필요한 의존성 제거
- [ ] 동적 import 적용 (필요한 경우)
- [ ] 번들 크기 분석 (`@next/bundle-analyzer`)

#### 성능 측정
- [ ] Lighthouse 점수 측정
- [ ] Core Web Vitals 확인
  - LCP (Largest Contentful Paint)
  - FID (First Input Delay)
  - CLS (Cumulative Layout Shift)
- [ ] 목표: 모든 지표 90점 이상

### 5.2 SEO 최적화

#### 메타 태그
- [ ] 모든 페이지에 title, description 설정
- [ ] Open Graph 태그 추가
  ```typescript
  export const metadata = {
    title: '글 제목',
    description: '글 요약',
    openGraph: {
      title: '글 제목',
      description: '글 요약',
      images: ['/og-image.jpg'],
      type: 'article',
    },
  };
  ```
- [ ] Twitter Card 설정

#### Sitemap
- [ ] `app/sitemap.ts` 생성
  ```typescript
  export default async function sitemap() {
    const posts = await getPosts();
    return posts.map((post) => ({
      url: `https://yourdomain.com/posts/${post.slug}`,
      lastModified: post.published,
    }));
  }
  ```

#### robots.txt
- [ ] `app/robots.ts` 생성
  ```typescript
  export default function robots() {
    return {
      rules: {
        userAgent: '*',
        allow: '/',
      },
      sitemap: 'https://yourdomain.com/sitemap.xml',
    };
  }
  ```

#### 구조화된 데이터 (JSON-LD)
- [ ] Article schema 추가 (글 상세 페이지)
- [ ] BreadcrumbList schema 추가

### 5.3 에러 처리 및 로딩 상태

#### 에러 페이지
- [ ] `app/error.tsx` - 에러 바운더리
- [ ] `app/not-found.tsx` - 404 페이지
- [ ] `app/posts/[slug]/not-found.tsx` - 글 없음 페이지

#### 로딩 상태
- [ ] `app/loading.tsx` - 로딩 UI
- [ ] `app/posts/[slug]/loading.tsx` - 글 로딩 UI
- [ ] Suspense 적용 (필요한 경우)

### 5.4 Analytics 및 모니터링

#### Analytics 설정
- [ ] Google Analytics 또는 Vercel Analytics 선택
- [ ] 스크립트 추가 (`app/layout.tsx`)
- [ ] 환경변수 설정
- [ ] 이벤트 트래킹 (선택)

#### 모니터링
- [ ] Vercel 대시보드에서 모니터링 설정
- [ ] 에러 추적 설정 (선택: Sentry)

### 5.5 문서화

#### README.md 업데이트
- [ ] 최종 기능 목록 업데이트
- [ ] 스크린샷 추가 (선택)
- [ ] 데모 링크 추가

#### 코드 주석
- [ ] 복잡한 로직에 주석 추가
- [ ] JSDoc 추가 (주요 함수)

### 5.6 최종 테스트

#### 기능 테스트
- [ ] 모든 페이지 접근 가능
- [ ] 모든 링크 작동
- [ ] 검색 기능 작동
- [ ] 카테고리 필터링 작동
- [ ] 반응형 디자인 확인

#### 크로스 브라우저 테스트
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

#### 디바이스 테스트
- [ ] Mobile (iOS, Android)
- [ ] Tablet
- [ ] Desktop

#### 빌드 테스트
- [ ] Production 빌드 성공
  ```bash
  npm run build
  npm run start
  ```
- [ ] 빌드 경고 없음
- [ ] TypeScript 에러 없음
- [ ] ESLint 에러 없음

### 5.7 Vercel 배포

#### 배포 준비
- [ ] GitHub 저장소에 코드 푸시
- [ ] `.env.local`이 `.gitignore`에 있는지 확인
- [ ] 배포 전 체크리스트 확인

#### Vercel 설정
- [ ] Vercel 계정 생성/로그인
- [ ] GitHub 저장소 연결
- [ ] 프로젝트 Import
- [ ] 프레임워크 프리셋 확인 (Next.js)
- [ ] 루트 디렉토리 확인

#### 환경변수 설정
- [ ] Vercel 대시보드에서 환경변수 추가
  - `NOTION_API_KEY` (Production, Preview, Development)
  - `NOTION_DATABASE_ID` (Production, Preview, Development)
  - 기타 환경변수 (선택)
- [ ] 환경변수 암호화 확인

#### 배포 실행
- [ ] 첫 배포 실행
- [ ] 배포 로그 확인
- [ ] 배포 URL 확인
- [ ] 프로덕션 사이트 테스트

#### 도메인 설정 (선택)
- [ ] 커스텀 도메인 구매
- [ ] Vercel에 도메인 추가
- [ ] DNS 설정
- [ ] SSL 인증서 확인

### 5.8 배포 후 확인

#### 프로덕션 테스트
- [ ] 모든 페이지 정상 작동
- [ ] Notion 데이터 동기화 확인
- [ ] 이미지 로딩 확인
- [ ] 반응형 디자인 확인
- [ ] 성능 측정 (Lighthouse)

#### 모니터링 설정
- [ ] Vercel Analytics 확인
- [ ] 에러 발생 모니터링
- [ ] 트래픽 모니터링

### 완료 조건
- [ ] 프로덕션 사이트가 정상 작동함
- [ ] Lighthouse 점수 90점 이상
- [ ] 모든 SEO 설정 완료
- [ ] Analytics 작동 확인
- [ ] 문서화 완료

---

## 추가 기능 (Future Enhancements)

이 섹션은 Phase 5 이후 추가 개발이 가능한 기능들입니다.

### 댓글 시스템
- [ ] utterances 또는 giscus 연동
- [ ] 댓글 컴포넌트 추가

### RSS 피드
- [ ] `app/rss.xml/route.ts` 생성
- [ ] RSS 피드 생성

### 조회수 트래킹
- [ ] 조회수 저장 (Vercel KV 또는 Firebase)
- [ ] 조회수 표시

### 관련 글 추천
- [ ] 태그 기반 관련 글 추천
- [ ] 카테고리 기반 관련 글 추천

### 글 목차 (TOC)
- [ ] Heading 추출
- [ ] 목차 컴포넌트
- [ ] 스크롤 시 현재 위치 하이라이트

### 공유 버튼
- [ ] 트위터 공유
- [ ] 페이스북 공유
- [ ] 링크 복사

### 읽기 모드
- [ ] 사이드바 숨기기
- [ ] 폰트 크기 조절
- [ ] 줄 간격 조절

---

## 현재 진행 상황

### 완료된 작업
- [x] Next.js 15 프로젝트 생성
- [x] TypeScript 설정
- [x] Tailwind CSS 설정
- [x] ESLint 설정
- [x] 기본 설정 파일 생성
- [x] README.md 작성
- [x] CONTRIBUTING.md 작성
- [x] .env.example 작성
- [x] PRD.md 작성

### 다음 단계
**Phase 1: 프로젝트 초기 설정 (골격)** 의 나머지 작업 진행

---

## 참고 사항

### 개발 시 주의사항
1. **순차적 진행**: 각 Phase를 순서대로 완료해야 합니다.
2. **완료 조건 확인**: 각 Phase의 완료 조건을 모두 충족해야 다음 Phase로 진행합니다.
3. **테스트**: 각 단계마다 테스트를 수행하여 문제를 조기에 발견합니다.
4. **문서화**: 복잡한 로직이나 중요한 결정사항은 주석으로 남깁니다.
5. **커밋**: 의미 있는 단위로 커밋하고 명확한 커밋 메시지를 작성합니다.

### 개발 우선순위
1. **Phase 1-3**: 필수 (MVP)
2. **Phase 4**: 중요 (사용자 경험 향상)
3. **Phase 5**: 필수 (배포 및 최적화)
4. **추가 기능**: 선택 (시간 여유가 있을 때)

### 예상 일정 (참고용)
- Phase 1: 프로젝트 초기 설정 - 작업 시간 기준
- Phase 2: 공통 모듈 개발 - 작업 시간 기준
- Phase 3: 핵심 기능 개발 - 작업 시간 기준
- Phase 4: 추가 기능 개발 - 작업 시간 기준
- Phase 5: 최적화 및 배포 - 작업 시간 기준

**참고**: 일정은 참고용이며, 실제 진행 상황에 따라 조정될 수 있습니다.

---

**이 로드맵을 따라 단계별로 진행하면 완성도 높은 Notion CMS 블로그를 구축할 수 있습니다.**
