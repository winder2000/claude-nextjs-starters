# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Next.js 16 + React 19 + Tailwind CSS v4 + shadcn 기반 모던 웹 스타터킷.

## ⚠️ Next.js 16 주의사항

**이 버전은 훈련 데이터와 API가 다를 수 있습니다.** 코드 작성 전 반드시 `node_modules/next/dist/docs/`의 가이드를 참조하세요 (AGENTS.md에 명시됨).

`next dev` 실행 시 AGENTS.md가 자동 재생성됩니다 — 커밋 시 항상 포함하세요.

## 명령어

```bash
npm run dev      # 개발 서버 (Turbopack)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 전체 검사 (eslint-config-next/core-web-vitals + typescript)
```

테스트 프레임워크 미설치 — 추가 시 이 파일에 명령어 기재.

## 아키텍처

- **App Router 기반**: `app/` 하위 모든 파일은 기본 서버 컴포넌트
- **클라이언트 컴포넌트**: 인터랙션이 필요한 경우 파일 상단에 `"use client"` 명시
- **라우트 구조**: `app/page.tsx` (홈), `app/components/`, `app/docs/`
- **특수 파일**: `error.tsx`, `loading.tsx`, `not-found.tsx` 각 라우트에 배치 가능

## 컴포넌트 & 경로 규칙

- shadcn 컴포넌트: `@/components/ui/` — **직접 수정 가능** (외부 패키지 아님)
- 레이아웃 컴포넌트: `@/components/layout/` (Header, Footer, PageContainer, SidebarLayout)
- 유틸: `@/lib/utils` (`cn()` 함수로 Tailwind 클래스 병합)
- 아이콘: `lucide-react` 사용

## TypeScript 스타일

- `type` 사용 선호 (`interface`보다)
- `@/*` 경로 별칭 사용 (상대 경로 대신)
- `tsconfig.json`의 `strict: true` 적용 중

## 테마 & 스타일

- Tailwind CSS v4: CSS 변수 테마, oklch 색상 체계
- shadcn style: `base-nova`, baseColor: `neutral`, cssVariables: true
- 다크모드: `next-themes`의 `ThemeProvider`로 관리 (`app/layout.tsx`)
- 토스트: `sonner` (`@/components/ui/sonner`)

## MCP 서버

`.mcp.json`에 Playwright MCP 서버 설정됨 — 브라우저 자동화 및 오류 수집에 활용 가능.
