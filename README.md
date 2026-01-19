# Notion CMS 개인 블로그

Notion을 CMS(Content Management System)로 활용한 개인 기술 블로그 프로젝트입니다.

## 프로젝트 소개

Notion의 직관적인 에디터에서 글을 작성하면 자동으로 블로그에 반영되는 실시간 동기화 시스템입니다. 별도의 관리자 페이지 없이 Notion만으로 콘텐츠를 관리할 수 있으며, 모바일에서도 쉽게 글을 작성하고 수정할 수 있습니다.

## 주요 기능

- ✅ Notion 데이터베이스와 실시간 동기화
- ✅ 블로그 글 목록 조회 (최신순 정렬)
- ✅ 개별 글 상세 페이지 (코드 하이라이팅 지원)
- ✅ 카테고리별 필터링
- ✅ 검색 기능
- ✅ 반응형 디자인 (모바일/태블릿/데스크톱)
- ✅ 다크 모드 지원 (선택)

## 기술 스택

### Frontend
- **프레임워크**: Next.js 15 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **UI 컴포넌트**: shadcn/ui
- **아이콘**: Lucide React
- **빌드 도구**: Turbopack

### CMS
- **Notion API**: @notionhq/client

### 배포
- **호스팅**: Vercel
- **도메인**: 커스텀 도메인 (선택)

### 개발 도구
- **패키지 매니저**: npm
- **코드 포맷터**: Prettier
- **린터**: ESLint

## 시작하기

### 사전 요구사항

- Node.js 20 이상
- npm
- Notion 계정 및 API 키

### 설치 방법

1. 저장소 클론
```bash
git clone <repository-url>
cd notion-cms-project
```

2. 의존성 설치
```bash
npm install
```

3. 환경변수 설정
`.env.local` 파일을 생성하고 아래 내용을 추가합니다:
```env
NOTION_API_KEY=your_notion_api_key_here
NOTION_DATABASE_ID=your_database_id_here
```

환경변수 설정 방법은 `.env.example` 파일을 참고하세요.

4. Notion 데이터베이스 설정
   - [Notion Integrations](https://www.notion.so/my-integrations)에서 API 키 발급
   - 데이터베이스 생성 및 다음 속성 추가:
     - Title (title) - 필수
     - Category (select) - 필수
     - Tags (multi_select) - 선택
     - Published (date) - 필수
     - Status (select) - 필수
     - Slug (text) - 선택
     - Description (text) - 선택

5. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인합니다.

## 사용 가능한 스크립트

```bash
# 개발 서버 실행 (Turbopack 사용)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# 린트 검사
npm run lint
```

## 프로젝트 구조

```
notion-cms-project/
├── app/                  # Next.js App Router
│   ├── layout.tsx       # 루트 레이아웃
│   ├── page.tsx         # 홈 페이지 (글 목록)
│   ├── posts/           # 글 상세 페이지
│   ├── category/        # 카테고리 페이지
│   └── globals.css      # 전역 스타일
├── components/          # React 컴포넌트
│   ├── layout/          # 레이아웃 컴포넌트
│   ├── notion/          # Notion 렌더러
│   └── ui/              # shadcn/ui 컴포넌트
├── lib/                 # 유틸리티 및 API
│   ├── notion/          # Notion 클라이언트 및 API
│   ├── utils.ts         # 공통 유틸리티
│   └── constants.ts     # 상수 정의
├── types/               # TypeScript 타입 정의
│   ├── notion.ts        # Notion 관련 타입
│   └── common.ts        # 공통 타입
├── public/              # 정적 파일
├── docs/                # 프로젝트 문서
│   └── PRD.md          # 제품 요구사항 정의서
├── .env.local           # 환경변수 (git 제외)
├── .env.example         # 환경변수 예시
└── package.json         # 의존성 관리
```

## 코딩 규칙

### 언어 및 커뮤니케이션
- 기본 응답 언어: 한국어
- 코드 주석: 한국어로 작성
- 커밋 메시지: 한국어로 작성
- 문서화: 한국어로 작성
- 변수명/함수명: 영어 (코드 표준 준수)

### 코드 스타일
- 들여쓰기: 2칸 (스페이스)
- 네이밍: camelCase
- TypeScript 타입 정의 필수

### 아키텍처 원칙
- 레이어드 아키텍처 (Controller → Service → Repository)
- DTO 패턴 사용
- 의존성 주입
- 서버 컴포넌트 우선 사용 (클라이언트 컴포넌트는 필요시에만)

### 필수 사항
- 에러 핸들링 필수
- API 응답 형식 일관성 유지
- 접근성(a11y) 고려
- 반응형 디자인 적용

자세한 개발 가이드는 [CONTRIBUTING.md](./CONTRIBUTING.md)를 참고하세요.

## Notion 데이터베이스 구조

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

## 배포

### Vercel 배포

1. GitHub 저장소를 Vercel에 연결
2. 프로젝트 설정에서 환경변수 추가
   - `NOTION_API_KEY`
   - `NOTION_DATABASE_ID`
3. 자동 배포 확인

### 환경변수 설정
Vercel 대시보드에서 다음 환경변수를 설정합니다:
- Production, Preview, Development 환경 모두 설정
- API 키는 절대 코드에 하드코딩하지 않음

## 성능 최적화

- **ISR (Incremental Static Regeneration)**: 60초마다 정적 페이지 재생성
- **이미지 최적화**: Next.js Image 컴포넌트 사용
- **코드 스플리팅**: App Router의 자동 코드 스플리팅 활용
- **캐싱**: Next.js fetch cache 활용

## 보안 고려사항

- 환경변수 관리: `.env.local`에 API 키 저장 (git 제외)
- API 키 노출 방지: 서버 컴포넌트에서만 Notion API 호출
- 입력 검증: 사용자 입력 검증 및 새니타이징

## 라이선스

MIT

## 문의

프로젝트 관련 문의사항이나 버그 리포트는 Issues를 통해 남겨주세요.

## 참고 자료

- [Notion API 공식 문서](https://developers.notion.com/)
- [Next.js 15 문서](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Vercel 문서](https://vercel.com/docs)
