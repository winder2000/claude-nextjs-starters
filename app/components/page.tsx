import { PageContainer } from "@/components/layout/page-container"
import ComponentShowcase from "./component-showcase"

export const metadata = {
  title: "컴포넌트 — NextStarter Kit",
  description: "30+ 프로덕션 수준의 UI 컴포넌트 쇼케이스",
}

export default function ComponentsPage() {
  return (
    <PageContainer>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">컴포넌트</h1>
          <p className="text-muted-foreground">
            shadcn + Radix UI 기반의 30+ 프로덕션 수준 컴포넌트를 확인하세요.
          </p>
        </div>
        <ComponentShowcase />
      </div>
    </PageContainer>
  )
}
