"use client"

import type { ReactNode } from "react"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { useFinAi } from "@/lib/finai/store"

export function ChatShell({
  title = "FinAI",
  right,
  children,
  footer,
  contentClassName,
  onBack,
}: {
  title?: string
  right?: ReactNode
  children: ReactNode
  footer?: ReactNode
  contentClassName?: string
  onBack?: () => void
}) {
  const { back } = useFinAi()

  return (
    <div className="flex h-full flex-col">
      <div className="relative z-0 shrink-0 bg-primary px-5 pb-9 pt-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack ?? back}
            aria-label="Retour"
            className="flex items-center gap-3 text-primary-foreground"
          >
            <ArrowLeft className="size-6" strokeWidth={2.5} />
            <h1 className="font-heading text-xl font-bold">{title}</h1>
          </button>
          {right}
        </div>
      </div>
      <div
        className={cn(
          "no-scrollbar relative z-10 -mt-5 flex-1 overflow-y-auto rounded-t-[28px] bg-background px-5 pt-6",
          contentClassName,
        )}
      >
        {children}
      </div>
      {footer ? (
        <div className="relative z-10 shrink-0 border-t border-border bg-background px-5 py-4">{footer}</div>
      ) : null}
    </div>
  )
}
