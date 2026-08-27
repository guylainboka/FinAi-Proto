"use client"

import { useMemo, useState } from "react"
import { Check } from "lucide-react"
import { ChatShell } from "@/components/finai/chat-shell"
import { StepFooter } from "@/components/finai/step-footer"
import { Button } from "@/components/ui/button"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

export function PlanScreen() {
  const { services, chatDraft, confirmProtection, navigate, back } = useFinAi()
  const service = useMemo(() => services.find((s) => s.id === chatDraft.serviceId), [services, chatDraft.serviceId])
  const [showConfirm, setShowConfirm] = useState(false)

  const amount = chatDraft.amount ?? service?.amount ?? 0

  return (
    <>
    <ChatShell footer={<StepFooter onBack={back} onContinue={() => setShowConfirm(true)} />}>
      <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-4">
        <p className="text-pretty leading-relaxed text-foreground">Parfait. Voici ton plan provisoire :</p>
      </div>

      <div className="mt-5 rounded-2xl bg-card p-5 shadow-sm ring-1 ring-border">
        <h2 className="font-heading text-lg font-bold text-foreground">Plan de Protection</h2>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-muted px-4 py-3.5">
          <span>
            <span className="block font-heading font-bold text-foreground">{service?.name ?? "Service"}</span>
            <span className="block text-sm text-muted-foreground">Échéance le {chatDraft.dueDay ?? 1} du mois</span>
          </span>
          <span className="font-heading text-lg font-bold text-foreground">{amount} USD</span>
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Total à isoler</p>
          <p className="mt-1 font-heading text-3xl font-extrabold text-foreground">{amount} USD</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <Button
          type="button"
          onClick={() => setShowConfirm(true)}
          className="h-12 rounded-2xl bg-primary font-heading text-base font-bold text-primary-foreground hover:bg-primary/90"
        >
          Oui, activer la protection
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={back}
          className="h-12 rounded-2xl border-2 border-primary bg-transparent font-heading text-base font-bold text-primary hover:bg-primary/5"
        >
          Modifier le plan
        </Button>
        <button
          type="button"
          onClick={() => navigate("home")}
          className="text-center text-sm font-semibold text-accent"
        >
          pas maintenant
        </button>
      </div>
    </ChatShell>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40">
          <div className="w-full max-w-[420px] rounded-t-[28px] bg-card px-6 pb-8 pt-3 shadow-2xl">
            <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-border" />
            <div className="flex flex-col items-center text-center">
              <span
                className={cn(
                  "flex size-16 items-center justify-center rounded-full bg-success ring-8 ring-success/40",
                )}
              >
                <Check className="size-8 text-success-foreground" strokeWidth={3} />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-foreground">Votre budget est protégé</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Plus besoin de vous inquiéter, ces fonds pour {service?.name ?? "ce service"} seront mis de côté lors
                de votre prochain dépôt dès que vous confirmerez le gel.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Button
                type="button"
                onClick={confirmProtection}
                className="h-12 rounded-2xl bg-primary font-heading text-base font-bold text-primary-foreground hover:bg-primary/90"
              >
                Génial
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowConfirm(false)}
                className="h-12 rounded-2xl border-2 border-primary bg-transparent font-heading text-base font-bold text-primary hover:bg-primary/5"
              >
                Modifier le plan
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
