"use client"

import { ArrowLeft } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"

export function ChatHeader({ title = "FinAI" }: { title?: string }) {
  const { back } = useFinAi()

  return (
    <div className="relative shrink-0 bg-primary px-5 pb-8 pt-6">
      <button
        type="button"
        onClick={back}
        aria-label="Retour"
        className="flex items-center gap-3 text-primary-foreground"
      >
        <ArrowLeft className="size-6" strokeWidth={2.5} />
        <h1 className="font-heading text-xl font-bold">{title}</h1>
      </button>
    </div>
  )
}
