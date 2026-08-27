"use client"

import { useMemo, useState } from "react"
import { CalendarDays } from "lucide-react"
import { ChatShell } from "@/components/finai/chat-shell"
import { StepFooter } from "@/components/finai/step-footer"
import { useFinAi } from "@/lib/finai/store"

export function DateScreen() {
  const { services, chatDraft, setDraftDueDay, navigate, back } = useFinAi()
  const service = useMemo(() => services.find((s) => s.id === chatDraft.serviceId), [services, chatDraft.serviceId])
  const [date, setDate] = useState("2026-05-05")

  function handleContinue() {
    const day = Number.parseInt(date.split("-")[2] ?? "5", 10)
    setDraftDueDay(day)
    navigate("chat-plan")
  }

  return (
    <ChatShell footer={<StepFooter onBack={back} onContinue={handleContinue} />}>
      <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-4">
        <p className="text-pretty leading-relaxed text-foreground">
          Pour {service?.name ?? "ce service"}, quel jour du mois dois-tu payer en général ?
        </p>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
        Sélectionnez la date de votre prochain prélèvement.
      </p>

      <div className="mt-6">
        <label className="text-xs font-bold uppercase tracking-wide text-accent">Date de prélèvement</label>
        <div className="relative mt-2">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full appearance-none rounded-xl border border-border bg-card px-4 py-3.5 pr-11 text-[15px] font-medium text-foreground outline-none focus:border-primary"
          />
          <CalendarDays
            className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      </div>
    </ChatShell>
  )
}
