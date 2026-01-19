# 개발 가이드

이 문서는 Notion CMS 블로그 프로젝트의 개발 가이드입니다.

## 목차

- [개발 환경 설정](#개발-환경-설정)
- [코딩 컨벤션](#코딩-컨벤션)
- [프로젝트 구조](#프로젝트-구조)
- [개발 워크플로우](#개발-워크플로우)
- [커밋 컨벤션](#커밋-컨벤션)
- [테스트 가이드](#테스트-가이드)
- [배포 프로세스](#배포-프로세스)

## 개발 환경 설정

### 필수 도구
- Node.js 20 이상
- npm
- Git
- VS Code (권장)

### VS Code 확장 프로그램 (권장)
- ESLint
- Prettier - Code formatter
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin (Volar)

### 초기 설정

1. 저장소 클론 및 의존성 설치
```bash
git clone <repository-url>
cd notion-cms-project
npm install
```

2. 환경변수 설정
```bash
cp .env.example .env.local
# .env.local 파일을 열어 실제 값으로 수정
```

3. Notion 설정
   - [Notion Integrations](https://www.notion.so/my-integrations)에서 새 Integration 생성
   - API 키 복사
   - Notion 데이터베이스 생성 및 Integration 연결
   - 데이터베이스 ID 복사

4. 개발 서버 실행
```bash
npm run dev
```

## 코딩 컨벤션

### TypeScript

#### 타입 정의
```typescript
// Good: 명시적 타입 정의
interface Post {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  published: string;
  status: 'draft' | 'published';
}

// Good: Props 타입 정의
interface PostCardProps {
  post: Post;
  onClick?: () => void;
}

// Bad: any 타입 사용
function getPost(): any {
  // ...
}
```

#### 함수 작성
```typescript
// Good: 함수 시그니처 명시
async function getPosts(): Promise<Post[]> {
  // ...
}

// Good: 매개변수 타입 명시
function formatDate(date: string, format: string = 'YYYY-MM-DD'): string {
  // ...
}
```

### 네이밍 컨벤션

#### 변수 및 함수
```typescript
// Good: camelCase
const userName = 'John';
function getUserPosts() { }

// Bad: snake_case
const user_name = 'John';
function get_user_posts() { }
```

#### 컴포넌트
```typescript
// Good: PascalCase
function PostCard() { }
export default PostCard;

// Good: 컴포넌트 파일명
// PostCard.tsx
// NotionRenderer.tsx
```

#### 상수
```typescript
// Good: UPPER_SNAKE_CASE
const MAX_POSTS_PER_PAGE = 10;
const API_BASE_URL = 'https://api.example.com';
```

### 코드 스타일

#### 들여쓰기
- 2칸 스페이스 사용
- 탭 문자 사용 금지

#### 따옴표
```typescript
// Good: 문자열에 작은따옴표 사용
const name = 'John';

// JSX에서는 큰따옴표 사용
<div className="container">
```

#### 세미콜론
```typescript
// Good: 세미콜론 사용
const name = 'John';
console.log(name);
```

#### 주석
```typescript
// Good: 한국어 주석
// 사용자 정보를 가져오는 함수
function getUserInfo() {
  // 캐시 확인
  const cached = cache.get('user');

  // 캐시가 있으면 반환
  if (cached) {
    return cached;
  }

  // API 호출
  return fetchUserFromAPI();
}
```

## 프로젝트 구조

### 디렉토리 구조

```
app/                    # Next.js App Router
├── layout.tsx         # 루트 레이아웃
├── page.tsx           # 홈 페이지
├── posts/             # 글 상세 페이지
│   └── [slug]/
│       └── page.tsx
├── category/          # 카테고리 페이지
│   └── [category]/
│       └── page.tsx
└── globals.css        # 전역 스타일

components/            # React 컴포넌트
├── layout/           # 레이아웃 컴포넌트
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Container.tsx
├── notion/           # Notion 렌더링 컴포넌트
│   └── NotionRenderer.tsx
├── post/             # 글 관련 컴포넌트
│   ├── PostCard.tsx
│   ├── PostList.tsx
│   └── PostMeta.tsx
└── ui/               # shadcn/ui 컴포넌트

lib/                  # 유틸리티 및 API
├── notion/          # Notion 관련
│   ├── client.ts    # Notion 클라이언트
│   ├── api.ts       # API 함수
│   └── parser.ts    # 데이터 파싱
├── utils.ts         # 공통 유틸리티
└── constants.ts     # 상수 정의

types/               # TypeScript 타입
├── notion.ts       # Notion 관련 타입
└── common.ts       # 공통 타입
```

### 파일 구성 원칙

#### 컴포넌트 작성
```typescript
// components/post/PostCard.tsx

import { Post } from '@/types/notion';

interface PostCardProps {
  post: Post;
  onClick?: () => void;
}

/**
 * 블로그 글 카드 컴포넌트
 * 글 목록에서 개별 글을 표시하는데 사용됩니다.
 */
export default function PostCard({ post, onClick }: PostCardProps) {
  return (
    <article className="post-card">
      <h2>{post.title}</h2>
      <p>{post.description}</p>
    </article>
  );
}
```

#### API 함수 작성
```typescript
// lib/notion/api.ts

import { Post } from '@/types/notion';
import { notion, DATABASE_ID } from './client';

/**
 * 발행된 모든 글 목록을 가져옵니다.
 * @param filter - 카테고리, 태그 필터 옵션
 * @returns 발행된 글 목록
 */
export async function getPosts(filter?: {
  category?: string;
  tag?: string;
}): Promise<Post[]> {
  try {
    const response = await notion.databases.query({
      database_id: DATABASE_ID,
      filter: {
        property: 'Status',
        select: { equals: 'published' },
      },
      sorts: [
        {
          property: 'Published',
          direction: 'descending',
        },
      ],
    });

    return response.results.map(parseNotionPage);
  } catch (error) {
    console.error('Failed to fetch posts:', error);
    throw new Error('글 목록을 가져오는데 실패했습니다');
  }
}
```

## 개발 워크플로우

### 1. 브랜치 전략

```bash
# 기능 개발
git checkout -b feature/add-search
git checkout -b feature/dark-mode

# 버그 수정
git checkout -b fix/post-rendering-issue

# 문서 작업
git checkout -b docs/update-readme
```

### 2. 개발 프로세스

1. **이슈 생성**: GitHub Issues에 작업 내용 작성
2. **브랜치 생성**: `feature/`, `fix/`, `docs/` 접두사 사용
3. **코드 작성**: 코딩 컨벤션 준수
4. **테스트**: 로컬에서 테스트 실행
5. **커밋**: 커밋 컨벤션 준수
6. **Push**: 원격 저장소에 푸시
7. **PR 생성**: Pull Request 작성
8. **코드 리뷰**: 리뷰 및 수정
9. **머지**: main 브랜치에 병합

### 3. 코드 리뷰 체크리스트

- [ ] 코드가 코딩 컨벤션을 따르는가?
- [ ] 타입이 올바르게 정의되었는가?
- [ ] 에러 핸들링이 적절한가?
- [ ] 주석이 명확하고 한국어로 작성되었는가?
- [ ] 불필요한 코드가 없는가?
- [ ] 성능 이슈가 없는가?
- [ ] 반응형 디자인이 적용되었는가?
- [ ] 접근성(a11y)이 고려되었는가?

## 커밋 컨벤션

### 커밋 메시지 형식

```
<타입>: <제목>

<본문> (선택사항)

<푸터> (선택사항)
```

### 타입

- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 수정
- `style`: 코드 포맷팅, 세미콜론 누락 등 (기능 변경 없음)
- `refactor`: 코드 리팩토링
- `test`: 테스트 코드 추가/수정
- `chore`: 빌드 프로세스, 패키지 매니저 설정 등

### 예시

```bash
# 좋은 예
feat: 검색 기능 추가
fix: 글 목록 렌더링 오류 수정
docs: README에 설치 방법 추가
style: PostCard 컴포넌트 스타일 개선
refactor: Notion API 호출 로직 개선
test: getPosts 함수 테스트 추가
chore: Tailwind CSS 설정 업데이트

# 나쁜 예
update code
fix bug
commit
```

### 커밋 메시지 작성 팁

1. **제목**
   - 50자 이내로 작성
   - 명령형으로 작성 ("추가했다" ❌, "추가" ⭕)
   - 마침표 사용 안 함

2. **본문** (선택)
   - 72자마다 줄바꿈
   - 무엇을, 왜 변경했는지 작성
   - 어떻게 변경했는지는 코드가 설명

3. **푸터** (선택)
   - 관련 이슈 번호 참조: `Closes #123`
   - Breaking Changes 명시

## 테스트 가이드

### 테스트 작성 원칙

1. **단위 테스트**: 개별 함수/컴포넌트 테스트
2. **통합 테스트**: 여러 모듈 간 상호작용 테스트
3. **E2E 테스트**: 사용자 시나리오 테스트

### 테스트 실행

```bash
# 테스트 실행 (추후 추가 예정)
npm run test

# 커버리지 확인
npm run test:coverage
```

## 배포 프로세스

### Vercel 자동 배포

1. **Preview 배포**
   - PR 생성 시 자동으로 Preview 환경 배포
   - 각 커밋마다 새로운 Preview URL 생성

2. **Production 배포**
   - main 브랜치에 병합 시 자동 배포
   - 배포 전 빌드 검증

### 배포 전 체크리스트

- [ ] 로컬에서 빌드 성공 확인 (`npm run build`)
- [ ] 환경변수 설정 확인
- [ ] 기능 테스트 완료
- [ ] 코드 리뷰 완료
- [ ] PR 승인 완료

### 환경변수 관리

```bash
# 개발 환경
.env.local

# Vercel 환경
# Dashboard > Settings > Environment Variables
# - Production
# - Preview
# - Development
```

## 문제 해결

### 자주 발생하는 문제

#### 1. Notion API 연결 오류
```bash
# 환경변수 확인
echo $NOTION_API_KEY
echo $NOTION_DATABASE_ID

# .env.local 파일 존재 확인
ls -la .env.local
```

#### 2. 빌드 오류
```bash
# 캐시 삭제 후 재빌드
rm -rf .next
npm run build
```

#### 3. 타입 오류
```bash
# TypeScript 타입 체크
npx tsc --noEmit
```

## 추가 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [Notion API 문서](https://developers.notion.com/)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)

## 문의

개발 관련 문의사항이나 제안은 GitHub Issues를 통해 남겨주세요.
