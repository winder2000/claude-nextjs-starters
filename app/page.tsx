import { PageContainer } from "@/components/layout/page-container"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { EmptyState } from "@/components/ui/empty-state"
import {
  AlertCircle, ArrowRight, CheckCircle2, Code2,
  Info, Layers, Package, Palette, Rocket,
  Shield, TriangleAlert, Zap,
} from "lucide-react"
import ComponentShowcase from "./components/component-showcase"
import { ContactForm } from "./components/contact-form"

const FEATURES = [
  { icon: Zap, title: "Next.js 16", desc: "App Router · Turbopack · Partial Prefetching", badge: "v16.5" },
  { icon: Palette, title: "Tailwind CSS v4", desc: "CSS 변수 테마 · oklch 색상 · 다크모드", badge: "v4.3" },
  { icon: Layers, title: "shadcn + Base UI", desc: "접근성 헤드리스 컴포넌트 + 디자인 시스템", badge: "최신" },
  { icon: Code2, title: "TypeScript 5", desc: "엄격한 타입 체크로 안전한 코드 작성", badge: "v5" },
  { icon: Shield, title: "react-hook-form + zod", desc: "검증된 폼 관리 & 스키마 유효성 검사", badge: "P1" },
  { icon: Rocket, title: "30+ 컴포넌트", desc: "Button · Table · Sheet · Progress · Checkbox · 등", badge: "완비" },
]

export default function Home() {
  return (
    <PageContainer>
      <div className="space-y-20">

        {/* ── 히어로 ── */}
        <section className="flex flex-col items-center gap-6 py-8 text-center">
          <Badge variant="secondary">Next.js 16 · React 19 · Tailwind v4 · shadcn</Badge>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            모던 웹 스타터킷
            <span className="block text-muted-foreground">바로 시작하세요</span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
            레이아웃, 컴포넌트, 폼, 토스트, 다크모드까지 — 프로덕션 수준의 기반이 모두 갖춰져 있습니다.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" className="gap-2">
              시작하기 <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <Package className="size-4" /> 컴포넌트 보기
            </Button>
          </div>
        </section>

        <Separator />

        {/* ── 기술 스택 카드 ── */}
        <section className="space-y-6">
          <SectionHeader title="기술 스택" desc="프로덕션을 위한 엄선된 도구들" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, desc, badge }) => (
              <Card key={title} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-4" />
                    </div>
                    <Badge variant="secondary">{badge}</Badge>
                  </div>
                  <CardTitle className="mt-3">{title}</CardTitle>
                  <CardDescription>{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* ── 컴포넌트 쇼케이스 (클라이언트) ── */}
        <ComponentShowcase />

        <Separator />

        {/* ── Alert 변형 ── */}
        <section className="space-y-6">
          <SectionHeader title="Alert" desc="상태 메시지 컴포넌트 — 4가지 variant" />
          <div className="space-y-3">
            <Alert variant="info">
              <Info className="size-4" />
              <AlertTitle>안내</AlertTitle>
              <AlertDescription>이것은 정보성 알림입니다. 사용자에게 유용한 정보를 전달합니다.</AlertDescription>
            </Alert>
            <Alert variant="success">
              <CheckCircle2 className="size-4" />
              <AlertTitle>성공</AlertTitle>
              <AlertDescription>작업이 성공적으로 완료되었습니다.</AlertDescription>
            </Alert>
            <Alert variant="warning">
              <TriangleAlert className="size-4" />
              <AlertTitle>주의</AlertTitle>
              <AlertDescription>이 작업은 되돌릴 수 없습니다. 신중하게 진행하세요.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircle className="size-4" />
              <AlertTitle>오류</AlertTitle>
              <AlertDescription>요청 처리 중 오류가 발생했습니다. 다시 시도해주세요.</AlertDescription>
            </Alert>
          </div>
        </section>

        <Separator />

        {/* ── Skeleton & Spinner ── */}
        <section className="space-y-6">
          <SectionHeader title="Skeleton & Spinner" desc="로딩 상태 컴포넌트" />
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>스켈레톤</CardTitle>
                <CardDescription>콘텐츠 로딩 플레이스홀더</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>스피너</CardTitle>
                <CardDescription>인라인 로딩 인디케이터 — 3가지 크기</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-6">
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="sm" />
                  <span className="text-xs text-muted-foreground">sm</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="md" />
                  <span className="text-xs text-muted-foreground">md</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="lg" />
                  <span className="text-xs text-muted-foreground">lg</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* ── Avatar ── */}
        <section className="space-y-6">
          <SectionHeader title="Avatar" desc="사용자 프로필 이미지 컴포넌트" />
          <div className="flex flex-wrap items-center gap-4">
            {[
              { src: "https://github.com/shadcn.png", fallback: "SC", label: "이미지" },
              { src: undefined, fallback: "AB", label: "폴백 AB" },
              { src: undefined, fallback: "CD", label: "폴백 CD" },
              { src: undefined, fallback: "EF", label: "폴백 EF" },
            ].map(({ src, fallback, label }) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <Avatar>
                  {src && <AvatarImage src={src} alt={fallback} />}
                  <AvatarFallback>{fallback}</AvatarFallback>
                </Avatar>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        {/* ── 폼 (react-hook-form + zod) ── */}
        <section className="space-y-6">
          <SectionHeader title="폼 — react-hook-form + zod" desc="검증 로직이 연동된 완성된 폼 예시" />
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>문의하기</CardTitle>
              <CardDescription>이름, 이메일, 메시지를 입력하면 Zod 검증이 적용됩니다</CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* ── EmptyState ── */}
        <section className="space-y-6">
          <SectionHeader title="EmptyState" desc="데이터가 없을 때 표시하는 빈 상태 컴포넌트" />
          <Card>
            <CardContent className="p-0">
              <EmptyState
                icon={Package}
                title="아직 항목이 없습니다"
                description="첫 번째 항목을 추가해서 시작해보세요."
                action={<Button size="sm">항목 추가</Button>}
              />
            </CardContent>
          </Card>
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
