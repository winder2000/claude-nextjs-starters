"use client"

import { Suspense } from "react"

function CurrentYear() {
  return <>{new Date().getFullYear()}</>
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            Built with Next.js 16 · React 19 · Tailwind CSS v4 · shadcn
          </p>
          <p className="text-sm text-muted-foreground">
            ©{" "}
            <Suspense fallback="2025">
              <CurrentYear />
            </Suspense>{" "}
            NextStarter Kit
          </p>
        </div>
      </div>
    </footer>
  )
}
