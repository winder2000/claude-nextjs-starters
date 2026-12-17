import { PageContainer } from "@/components/layout/page-container"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion"
import { Code2, FileText, Layers, Package, Palette, Rocket, Shield, Zap } from "lucide-react"

export const metadata = {
  title: "문서 — NextStarter Kit",
  description: "NextStarter Kit 사용 가이드 및 기술 문서",
}

const TECH_STACK = [
  {
    icon: Zap,
    name: "Next.js 16",
    version: "v16.5",
    desc: "App Router, Turbopack, Partial Prefetching 등 최신 기능이 포함된 React 풀스택 프레임워크",
    docs: "https://nextjs.org/docs",
  },
  {
    icon: Palette,
    name: "Tailwind CSS v4",
    version: "v4.3",
    desc: "CSS 변수 기반 테마, oklch 색상 모델, 다크모드를 지원하는 유틸리티 CSS 프레임워크",
    docs: "https://tailwindcss.com/docs",
  },
  {
    icon: Layers,
    name: "shadcn/ui",
    version: "최신",
    desc: "Radix UI 기반의 접근성이 보장된 헤드리스 컴포넌트 라이브러리. 소스 코드를 직접 소유합니다.",
    docs: "https://ui.shadcn.com",
  },
  {
    icon: Code2,
    name: "TypeScript 5",
    version: "v5",
    desc: "정적 타입 검사로 안전한 코드를 작성하고 개발 생산성을 높입니다.",
    docs: "https://www.typescriptlang.org/docs",
  },
  {
    icon: Shield,
    name: "react-hook-form + zod",
    version: "최신",
    desc: "성능 최적화된 폼 관리와 TypeScript 친화적인 스키마 기반 유효성 검사",
    docs: "https://react-hook-form.com",
  },
  {
    icon: Package,
    name: "usehooks-ts",
    version: "v3.1",
    desc: "TypeScript로 작성된 재사용 가능한 React 커스텀 훅 모음",
    docs: "https://usehooks-ts.com",
  },
]

const STRUCTURE = [
  { path: "app/", desc: "Next.js App Router 라우트 디렉토리" },
  { path: "app/layout.tsx", desc: "루트 레이아웃 — Header, Footer, ThemeProvider 포함" },
  { path: "app/page.tsx", desc: "홈 페이지 — 기술 스택, 쇼케이스, 폼 예시" },
  { path: "app/components/", desc: "컴포넌트 쇼케이스 페이지 및 클라이언트 컴포넌트" },
  { path: "app/docs/", desc: "현재 페이지 — 기술 문서" },
  { path: "components/layout/", desc: "Header, Footer, PageContainer, SidebarLayout" },
  { path: "components/ui/", desc: "30+ shadcn 기반 UI 컴포넌트" },
  { path: "components/theme-provider.tsx", desc: "next-themes 기반 다크모드 프로바이더" },
  { path: "lib/utils.ts", desc: "cn() 등 공통 유틸리티 함수" },
]

const FAQS = [
  {
    q: "다크모드는 어떻게 동작하나요?",
    a: "next-themes 라이브러리를 사용합니다. 헤더의 토글 버튼으로 라이트 / 다크 / 시스템 모드를 전환할 수 있으며, 선택 값은 localStorage에 저장됩니다.",
  },
  {
    q: "새 페이지를 추가하려면 어떻게 하나요?",
    a: "app/ 디렉토리 아래 새 폴더를 만들고 page.tsx 파일을 추가하면 자동으로 라우트가 생성됩니다. PageContainer로 감싸면 일관된 레이아웃이 적용됩니다.",
  },
  {
    q: "컴포넌트 테마(색상)를 바꾸려면 어떻게 하나요?",
    a: "app/globals.css의 CSS 변수(--primary, --background 등)를 수정하면 전체 디자인 토큰이 일괄 변경됩니다. oklch 색상 모델을 사용합니다.",
  },
  {
    q: "폼에 필드를 추가하려면?",
    a: "react-hook-form과 zod가 이미 설치되어 있습니다. zod 스키마에 필드를 추가하고, components/ui/form.tsx의 FormField 컴포넌트를 사용하세요.",
  },
  {
    q: "서버 컴포넌트와 클라이언트 컴포넌트를 어떻게 구분하나요?",
    a: "상태(useState, useEffect)나 브라우저 API를 사용하는 컴포넌트 최상단에 'use client'를 선언합니다. 나머지는 기본적으로 서버 컴포넌트입니다.",
  },
]

export default function DocsPage() {
  return (
    <PageContainer>
      <div className="space-y-16">

        {/* 헤더 */}
        <section className="space-y-2">
          <div className="flex items-center gap-2">
            <FileText className="size-6 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight">문서</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            NextStarter Kit의 기술 스택, 프로젝트 구조, 사용 방법을 안내합니다.
          </p>
        </section>

        <Separator />

        {/* 빠른 시작 */}
        <section className="space-y-6">
          <SectionHeader title="빠른 시작" desc="로컬 개발 환경 세팅" />
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-medium">1. 의존성 설치</p>
                <pre className="rounded-lg bg-muted px-4 py-3 text-sm font-mono overflow-x-auto">
                  npm install
                </pre>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">2. 개발 서버 실행</p>
                <pre className="rounded-lg bg-muted px-4 py-3 text-sm font-mono overflow-x-auto">
                  npm run dev
                </pre>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">3. 브라우저에서 열기</p>
                <pre className="rounded-lg bg-muted px-4 py-3 text-sm font-mono overflow-x-auto">
                  http://localhost:3000
                </pre>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* 기술 스택 */}
        <section className="space-y-6">
          <SectionHeader title="기술 스택" desc="이 스타터킷에 포함된 주요 패키지" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_STACK.map(({ icon: Icon, name, version, desc }) => (
              <Card key={name} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-4" />
                    </div>
                    <Badge variant="secondary">{version}</Badge>
                  </div>
                  <CardTitle className="mt-3 text-base">{name}</CardTitle>
                  <CardDescription className="text-xs">{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 프로젝트 구조 */}
        <section className="space-y-6">
          <SectionHeader title="프로젝트 구조" desc="주요 디렉토리 및 파일 설명" />
          <Card>
            <CardContent className="pt-6">
              <div className="divide-y divide-border">
                {STRUCTURE.map(({ path, desc }) => (
                  <div key={path} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:gap-4">
                    <code className="shrink-0 rounded bg-muted px-2 py-0.5 text-xs font-mono text-primary w-fit sm:w-64">
                      {path}
                    </code>
                    <span className="text-sm text-muted-foreground">{desc}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* FAQ */}
        <section className="space-y-6">
          <SectionHeader title="자주 묻는 질문" desc="개발 중 자주 발생하는 궁금증" />
          <Accordion type="single" collapsible className="max-w-2xl">
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

      </div>
    </PageContainer>
  )
}

function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="space-y-1">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  )
}
