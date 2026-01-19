export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-24">
      <h1 className="text-4xl font-bold tracking-tight">
        Notion CMS 블로그
      </h1>
      <p className="text-lg text-muted-foreground">
        개발 환경 설정 완료 ✓
      </p>
      <div className="mt-8 rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="text-2xl font-semibold">Phase 1 완료</h2>
        <ul className="mt-4 space-y-2 text-sm">
          <li>✓ Next.js 15 + TypeScript 설정</li>
          <li>✓ Tailwind CSS + shadcn/ui 통합</li>
          <li>✓ 프로젝트 구조 생성</li>
          <li>→ 다음: Phase 2 공통 모듈 개발</li>
        </ul>
      </div>
    </main>
  )
}
