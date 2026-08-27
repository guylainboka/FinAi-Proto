"use client"

import { useMemo, useState } from "react"
import { ChatShell } from "@/components/finai/chat-shell"
import { StepFooter } from "@/components/finai/step-footer"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

const PRESETS = [
  { amount: 10, tag: "Recommandé" },
  { amount: 15, tag: null },
  { amount: 20, tag: null },
]

export function AmountScreen() {
  const { services, chatDraft, setDraftAmount, navigate, back } = useFinAi()
  const service = useMemo(() => services.find((s) => s.id === chatDraft.serviceId), [services, chatDraft.serviceId])
  const [customAmount, setCustomAmount] = useState("")

  const isPresetSelected = (amount: number) => chatDraft.amount === amount && customAmount === ""

  return (
    <ChatShell
      footer={
        <StepFooter
          onBack={back}
          onContinue={() => navigate("chat-date")}
          continueDisabled={!chatDraft.amount}
        />
      }
    >
      <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-4">
        <p className="text-pretty leading-relaxed text-foreground">
          OK. Commençons par {service?.name ?? "ce service"}. Quel montant dois-je protéger chaque mois ?
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {PRESETS.map(({ amount, tag }) => (
          <button
            key={amount}
            type="button"
            onClick={() => {
              setCustomAmount("")
              setDraftAmount(amount)
            }}
            className={cn(
              "flex items-center justify-between rounded-2xl bg-card px-5 py-4 text-left shadow-sm ring-1 ring-border transition-colors",
              isPresetSelected(amount) && "ring-2 ring-primary",
            )}
          >
            <span>
              <span className="block font-heading text-lg font-bold text-foreground">{amount} USD</span>
              {tag && <span className="text-sm text-muted-foreground">{tag}</span>}
            </span>
            <span
              className={cn(
                "flex size-5 items-center justify-center rounded-full border-2",
                isPresetSelected(amount) ? "border-primary" : "border-muted-foreground/40",
              )}
            >
              {isPresetSelected(amount) && <span className="size-2.5 rounded-full bg-primary" />}
            </span>
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm font-medium text-foreground">Saisir un autre montant</p>
      <div className="mt-2 flex items-center justify-between rounded-2xl bg-card px-5 py-4 shadow-sm ring-1 ring-border">
        <input
          type="number"
          min={0}
          inputMode="decimal"
          placeholder="Ex: 25.00"
          value={customAmount}
          onChange={(e) => {
            const value = e.target.value
            setCustomAmount(value)
            const parsed = Number.parseFloat(value)
            if (!Number.isNaN(parsed) && parsed > 0) {
              setDraftAmount(parsed)
            }
          }}
          className="w-full bg-transparent font-heading text-lg font-semibold text-foreground outline-none placeholder:text-muted-foreground placeholder:font-normal"
        />
        <span className="font-heading text-sm font-bold text-muted-foreground">USD</span>
      </div>
    </ChatShell>
  )
}
