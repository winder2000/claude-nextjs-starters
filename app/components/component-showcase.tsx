"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList,
  BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem,
  PaginationLink, PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"
import { Separator } from "@/components/ui/separator"
import {
  ChevronDown, Copy, Home, Info, LogOut, PanelLeft, Settings, Trash2, User,
} from "lucide-react"
import { cn } from "@/lib/utils"

const BUTTON_VARIANTS = [
  { variant: "default", label: "기본" },
  { variant: "secondary", label: "보조" },
  { variant: "outline", label: "아웃라인" },
  { variant: "ghost", label: "고스트" },
  { variant: "destructive", label: "위험" },
  { variant: "link", label: "링크" },
] as const

const BADGE_VARIANTS = [
  { variant: "default", label: "기본" },
  { variant: "secondary", label: "보조" },
  { variant: "outline", label: "아웃라인" },
  { variant: "success", label: "성공" },
  { variant: "destructive", label: "위험" },
] as const

const TABLE_DATA = [
  { id: "INV-001", status: "완료", method: "카드", amount: "₩125,000" },
  { id: "INV-002", status: "대기", method: "계좌이체", amount: "₩48,500" },
  { id: "INV-003", status: "취소", method: "카드", amount: "₩92,000" },
  { id: "INV-004", status: "완료", method: "카카오페이", amount: "₩215,000" },
]

const STATUS_STYLES: Record<string, string> = {
  완료: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  대기: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  취소: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
}

export default function ComponentShowcase() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [progress, setProgress] = useState(60)
  const [notifications, setNotifications] = useState(true)
  const [marketing, setMarketing] = useState(false)
  const [plan, setPlan] = useState("pro")
  const [currentPage, setCurrentPage] = useState(2)

  return (
    <TooltipProvider>
      <div className="space-y-16">

        {/* ── 버튼 & 배지 ── */}
        <section className="space-y-6">
          <SectionHeader title="Button & Badge" desc="variant · size가 완성된 원자 컴포넌트" />
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>버튼</CardTitle>
                <CardDescription>6가지 variant + size 지원</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {BUTTON_VARIANTS.map(({ variant, label }) => (
                  <Button key={variant} variant={variant}>{label}</Button>
                ))}
              </CardContent>
              <CardFooter className="gap-2">
                <Button size="sm">Small</Button>
                <Button>Default</Button>
                <Button size="lg">Large</Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>배지</CardTitle>
                <CardDescription>상태 · 카테고리 표시용</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 items-center">
                {BADGE_VARIANTS.map(({ variant, label }) => (
                  <Badge key={variant} variant={variant}>{label}</Badge>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* ── Breadcrumb ── */}
        <section className="space-y-6">
          <SectionHeader title="Breadcrumb" desc="페이지 계층 탐색 경로" />
          <Card>
            <CardContent className="pt-6 space-y-4">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/" className="flex items-center gap-1">
                      <Home className="size-3.5" /> 홈
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/components">컴포넌트</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* ── Progress ── */}
        <section className="space-y-6">
          <SectionHeader title="Progress" desc="작업 진행률 표시 바" />
          <Card className="max-w-md">
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">업로드 진행률</span>
                  <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>
              <Progress value={25} />
              <Progress value={75} />
              <Progress value={100} />
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setProgress(Math.max(0, progress - 10))}>−10</Button>
                <Button size="sm" variant="outline" onClick={() => setProgress(Math.min(100, progress + 10))}>+10</Button>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* ── Checkbox · Switch · RadioGroup ── */}
        <section className="space-y-6">
          <SectionHeader title="Checkbox · Switch · Radio" desc="선택 입력 컴포넌트 — 폼 필수 요소" />
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader><CardTitle>Checkbox</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {[
                  { id: "terms", label: "이용약관에 동의합니다" },
                  { id: "privacy", label: "개인정보 처리방침 동의" },
                  { id: "marketing2", label: "마케팅 수신 동의 (선택)" },
                ].map(({ id, label }) => (
                  <div key={id} className="flex items-center gap-2">
                    <Checkbox id={id} />
                    <Label htmlFor={id} className="text-sm font-normal cursor-pointer">{label}</Label>
                  </div>
                ))}
                <div className="flex items-center gap-2 opacity-50">
                  <Checkbox id="disabled" disabled defaultChecked />
                  <Label htmlFor="disabled" className="text-sm font-normal">비활성화</Label>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Switch</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="notifications" className="font-normal">알림</Label>
                  <Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="marketing" className="font-normal">마케팅 이메일</Label>
                  <Switch id="marketing" checked={marketing} onCheckedChange={setMarketing} />
                </div>
                <div className="flex items-center justify-between opacity-50">
                  <Label className="font-normal">비활성화</Label>
                  <Switch disabled />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Radio Group</CardTitle></CardHeader>
              <CardContent>
                <RadioGroup value={plan} onValueChange={setPlan} className="space-y-2">
                  {[
                    { value: "free", label: "무료 플랜", desc: "월 100건 제한" },
                    { value: "pro", label: "Pro 플랜", desc: "월 ₩19,900" },
                    { value: "enterprise", label: "Enterprise", desc: "무제한" },
                  ].map(({ value, label, desc }) => (
                    <div key={value} className="flex items-center gap-2">
                      <RadioGroupItem value={value} id={`plan-${value}`} />
                      <Label htmlFor={`plan-${value}`} className="font-normal cursor-pointer">
                        <span className="font-medium">{label}</span>
                        <span className="text-xs text-muted-foreground ml-1.5">{desc}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* ── 인풋 ── */}
        <section className="space-y-6">
          <SectionHeader title="Input" desc="폼 입력 기본 컴포넌트" />
          <Card className="max-w-md">
            <CardContent className="pt-6">
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <Input placeholder="기본 입력" />
                <Input placeholder="이메일" type="email" autoComplete="username" />
                <Input placeholder="비밀번호" type="password" autoComplete="current-password" />
                <Input placeholder="비활성화" disabled />
                <Input placeholder="오류 상태" aria-invalid="true" />
              </form>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* ── Table ── */}
        <section className="space-y-6">
          <SectionHeader title="Table" desc="데이터 목록 — 정렬·선택·페이지네이션 연동 가능" />
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableCaption className="pb-4">최근 거래 내역</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>주문번호</TableHead>
                    <TableHead>상태</TableHead>
                    <TableHead>결제방법</TableHead>
                    <TableHead className="text-right">금액</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {TABLE_DATA.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-mono text-xs">{row.id}</TableCell>
                      <TableCell>
                        <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", STATUS_STYLES[row.status])}>
                          {row.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{row.method}</TableCell>
                      <TableCell className="text-right font-medium">{row.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* ── Pagination ── */}
        <section className="space-y-6">
          <SectionHeader title="Pagination" desc="페이지 탐색 — 현재 페이지 하이라이트" />
          <Card>
            <CardContent className="pt-6">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => { e.preventDefault(); setCurrentPage(Math.max(1, currentPage - 1)) }}
                    />
                  </PaginationItem>
                  {[1, 2, 3].map((page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        href="#"
                        isActive={page === currentPage}
                        onClick={(e) => { e.preventDefault(); setCurrentPage(page) }}
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(10) }}>
                      10
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => { e.preventDefault(); setCurrentPage(Math.min(10, currentPage + 1)) }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                현재 페이지: {currentPage} / 10
              </p>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* ── Popover ── */}
        <section className="space-y-6">
          <SectionHeader title="Popover" desc="인라인 플로팅 패널 — 간단한 폼·정보 표시" />
          <div className="flex flex-wrap gap-3">
            <Popover>
              <PopoverTrigger className={cn(buttonVariants({ variant: "outline" }), "gap-2")}>
                <Info className="size-4" /> 정보 보기
              </PopoverTrigger>
              <PopoverContent>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">컴포넌트 정보</h4>
                  <p className="text-xs text-muted-foreground">
                    Popover는 Radix UI의 @radix-ui/react-popover 기반으로 접근성과 포커스 트랩이 자동으로 처리됩니다.
                  </p>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </section>

        <Separator />

        {/* ── Dialog & AlertDialog & Sheet ── */}
        <section className="space-y-6">
          <SectionHeader title="Dialog · AlertDialog · Sheet" desc="오버레이 패밀리 — 각각의 사용 시나리오" />
          <div className="flex flex-wrap gap-3">
            {/* Dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger className={buttonVariants({ variant: "outline" })}>
                Dialog 열기
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>프로필 편집</DialogTitle>
                  <DialogDescription>
                    변경 사항을 저장하면 즉시 적용됩니다.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">이름</Label>
                    <Input id="name" placeholder="홍길동" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email-dialog">이메일</Label>
                    <Input id="email-dialog" type="email" placeholder="you@example.com" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>취소</Button>
                  <Button onClick={() => { setDialogOpen(false); toast.success("저장되었습니다!") }}>저장</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* AlertDialog */}
            <AlertDialog>
              <AlertDialogTrigger className={buttonVariants({ variant: "outline" })}>
                AlertDialog 열기
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
                  <AlertDialogDescription>
                    이 작업은 되돌릴 수 없습니다. 데이터가 영구적으로 삭제됩니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>취소</AlertDialogCancel>
                  <AlertDialogAction onClick={() => toast.error("삭제되었습니다.")}>
                    삭제
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            {/* Sheet */}
            <Sheet>
              <SheetTrigger className={cn(buttonVariants({ variant: "outline" }), "gap-2")}>
                <PanelLeft className="size-4" /> Sheet 열기
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>알림 설정</SheetTitle>
                  <SheetDescription>
                    알림 수신 방식을 설정합니다.
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {[
                    { id: "s-push", label: "푸시 알림" },
                    { id: "s-email", label: "이메일 알림" },
                    { id: "s-sms", label: "SMS 알림" },
                  ].map(({ id, label }) => (
                    <div key={id} className="flex items-center justify-between">
                      <Label htmlFor={id} className="font-normal">{label}</Label>
                      <Switch id={id} defaultChecked={id === "s-push"} />
                    </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </section>

        <Separator />

        {/* ── Toast ── */}
        <section className="space-y-6">
          <SectionHeader title="Toast (Sonner)" desc="비침습적 알림 메시지 — 4가지 타입" />
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => toast("기본 알림 메시지입니다.")}>기본</Button>
            <Button variant="outline" onClick={() => toast.success("저장되었습니다!")}>성공</Button>
            <Button variant="outline" onClick={() => toast.error("오류가 발생했습니다.")}>오류</Button>
            <Button variant="outline" onClick={() => toast.warning("주의가 필요합니다.")}>경고</Button>
            <Button
              variant="outline"
              onClick={() =>
                toast("파일 삭제", {
                  description: "파일이 삭제됩니다.",
                  action: { label: "되돌리기", onClick: () => toast.success("취소되었습니다.") },
                })
              }
            >
              액션 포함
            </Button>
          </div>
        </section>

        <Separator />

        {/* ── Dropdown ── */}
        <section className="space-y-6">
          <SectionHeader title="Dropdown Menu" desc="컨텍스트 액션 메뉴" />
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(buttonVariants({ variant: "outline" }), "gap-2")}>
              내 계정 <ChevronDown className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48">
              <DropdownMenuLabel>winder2000</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem><User className="size-4" /> 프로필</DropdownMenuItem>
              <DropdownMenuItem><Settings className="size-4" /> 설정</DropdownMenuItem>
              <DropdownMenuItem><Copy className="size-4" /> 초대 링크 복사</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                <LogOut className="size-4" /> 로그아웃
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </section>

        <Separator />

        {/* ── Select ── */}
        <section className="space-y-6">
          <SectionHeader title="Select" desc="드롭다운 단일 선택" />
          <Select>
            <SelectTrigger className="w-56">
              <SelectValue placeholder="프레임워크 선택..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="next">Next.js</SelectItem>
              <SelectItem value="remix">Remix</SelectItem>
              <SelectItem value="astro">Astro</SelectItem>
              <SelectItem value="nuxt">Nuxt</SelectItem>
            </SelectContent>
          </Select>
        </section>

        <Separator />

        {/* ── Tooltip ── */}
        <section className="space-y-6">
          <SectionHeader title="Tooltip" desc="호버 시 추가 정보 표시" />
          <div className="flex gap-3">
            <Tooltip>
              <TooltipTrigger className={buttonVariants({ variant: "outline" })}>
                호버하세요
              </TooltipTrigger>
              <TooltipContent>추가 설명을 여기에 표시합니다</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
                <Settings className="size-4" />
                <span className="sr-only">설정</span>
              </TooltipTrigger>
              <TooltipContent side="bottom">설정 열기</TooltipContent>
            </Tooltip>
          </div>
        </section>

        <Separator />

        {/* ── Tabs ── */}
        <section className="space-y-6">
          <SectionHeader title="Tabs" desc="콘텐츠 전환 탭" />
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">개요</TabsTrigger>
              <TabsTrigger value="analytics">분석</TabsTrigger>
              <TabsTrigger value="settings">설정</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <Card>
                <CardContent className="pt-6 text-sm text-muted-foreground">
                  개요 탭 콘텐츠입니다. 주요 지표와 요약 정보를 여기에 표시합니다.
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="analytics">
              <Card>
                <CardContent className="pt-6 text-sm text-muted-foreground">
                  분석 탭 콘텐츠입니다. 차트와 통계 데이터를 여기에 표시합니다.
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="settings">
              <Card>
                <CardContent className="pt-6 text-sm text-muted-foreground">
                  설정 탭 콘텐츠입니다. 구성 옵션을 여기에 표시합니다.
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator />

        {/* ── Accordion ── */}
        <section className="space-y-6">
          <SectionHeader title="Accordion" desc="접이식 콘텐츠 패널" />
          <Accordion type="single" collapsible className="max-w-xl">
            <AccordionItem value="item-1">
              <AccordionTrigger>이 스타터킷은 무엇인가요?</AccordionTrigger>
              <AccordionContent>
                Next.js 16, React 19, Tailwind CSS v4, shadcn 기반의 모던 웹 개발 스타터킷입니다.
                프로덕션 수준의 컴포넌트와 레이아웃이 미리 구성되어 있습니다.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>어떻게 커스터마이징하나요?</AccordionTrigger>
              <AccordionContent>
                <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">globals.css</code>의 CSS 변수를 수정하면
                전체 디자인 토큰이 일괄 변경됩니다. 다크모드도 자동으로 반영됩니다.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>폼 검증은 어떻게 추가하나요?</AccordionTrigger>
              <AccordionContent>
                <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">react-hook-form</code>과{" "}
                <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">zod</code>가 이미 설치되어 있습니다.
                <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">components/ui/form.tsx</code>를 활용하세요.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

      </div>
    </TooltipProvider>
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
