"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { ChatShell } from "@/components/finai/chat-shell"
import { StepFooter } from "@/components/finai/step-footer"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

export function SelectServiceScreen() {
  const { services, chatDraft, setDraftService, navigate, back } = useFinAi()
  const [currency, setCurrency] = useState<"USD" | "CDF">("USD")
  const [currencyOpen, setCurrencyOpen] = useState(false)

  return (
    <ChatShell
      footer={
        <StepFooter
          onBack={back}
          onContinue={() => navigate("chat-amount")}
          continueDisabled={!chatDraft.serviceId}
        />
      }
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => setCurrencyOpen((o) => !o)}
          className="flex w-full items-center justify-between rounded-2xl bg-primary px-5 py-4 text-left"
        >
          <span>
            <span className="block text-xs font-medium text-primary-foreground/70">Devise</span>
            <span className="block font-heading text-2xl font-bold text-primary-foreground">{currency}</span>
          </span>
          <ChevronDown
            className={cn("size-6 text-primary-foreground transition-transform", currencyOpen && "rotate-180")}
          />
        </button>
        {currencyOpen && (
          <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl bg-card shadow-lg ring-1 ring-border">
            {(["USD", "CDF"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCurrency(c)
                  setCurrencyOpen(false)
                }}
                className={cn(
                  "w-full px-5 py-3 text-left font-heading text-base font-semibold",
                  c === currency ? "bg-info text-info-foreground" : "text-foreground hover:bg-muted",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <h2 className="font-heading text-lg font-bold text-foreground">Liste de service</h2>
        <button type="button" className="text-sm font-semibold text-accent">
          gérés
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-3">
        {services.map((service) => {
          const selected = chatDraft.serviceId === service.id
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => setDraftService(service.id)}
              className={cn(
                "flex items-center justify-between rounded-2xl bg-secondary px-5 py-4 text-left font-heading font-bold text-secondary-foreground transition-all",
                selected && "ring-2 ring-primary",
              )}
            >
              <span>{service.name}</span>
              {service.protected && (
                <span className="rounded-full bg-card px-2.5 py-1 text-xs font-semibold text-accent">Protégé</span>
              )}
            </button>
          )
        })}
      </div>
    </ChatShell>
  )
}
