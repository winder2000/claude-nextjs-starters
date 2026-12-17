import Link from "next/link"
import { cn } from "@/lib/utils"

/** 사이드바 + 메인 콘텐츠 2열 레이아웃 */
function SidebarLayout({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-layout"
      className={cn("flex min-h-screen w-full", className)}
      {...props}
    />
  )
}

/** 고정 너비 사이드바 영역 */
function Sidebar({ className, ...props }: React.ComponentProps<"aside">) {
  return (
    <aside
      data-slot="sidebar"
      className={cn(
        "hidden w-56 shrink-0 flex-col border-r border-border bg-sidebar md:flex",
        className
      )}
      {...props}
    />
  )
}

/** 사이드바 상단 로고/헤더 영역 */
function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("flex h-14 items-center border-b border-sidebar-border px-4", className)}
      {...props}
    />
  )
}

/** 사이드바 스크롤 가능한 메뉴 영역 */
function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn("flex-1 overflow-y-auto py-3", className)}
      {...props}
    />
  )
}

/** 사이드바 하단 고정 영역 (사용자 프로필 등) */
function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("border-t border-sidebar-border p-3", className)}
      {...props}
    />
  )
}

/** 사이드바 메뉴 그룹 레이블 */
function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="sidebar-group-label"
      className={cn("mb-1 px-3 text-xs font-medium uppercase tracking-wider text-sidebar-foreground/50", className)}
      {...props}
    />
  )
}

type SidebarItemProps = {
  active?: boolean
  href?: string
} & React.ComponentProps<"button">

/** 사이드바 단일 메뉴 아이템 — href 있으면 Next.js Link, 없으면 button */
function SidebarItem({ className, active, href, children, ...props }: SidebarItemProps) {
  const itemClass = cn(
    "mx-2 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors w-[calc(100%-1rem)]",
    "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
    active && "bg-sidebar-accent text-sidebar-accent-foreground font-medium",
    className
  )

  if (href) {
    return (
      <Link
        data-slot="sidebar-item"
        data-active={active || undefined}
        href={href}
        className={itemClass}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      data-slot="sidebar-item"
      data-active={active || undefined}
      type="button"
      className={itemClass}
      {...props}
    >
      {children}
    </button>
  )
}

/** 사이드바 오른쪽 메인 콘텐츠 영역 */
function SidebarMain({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-main"
      className={cn("flex flex-1 flex-col overflow-hidden", className)}
      {...props}
    />
  )
}

export {
  SidebarLayout, Sidebar, SidebarHeader, SidebarContent,
  SidebarFooter, SidebarGroupLabel, SidebarItem, SidebarMain,
}
