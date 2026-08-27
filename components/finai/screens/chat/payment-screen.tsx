"use client"

import { useMemo, useState } from "react"
import { Check, Wallet } from "lucide-react"
import { ChatShell } from "@/components/finai/chat-shell"
import { Button } from "@/components/ui/button"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

export function PaymentScreen() {
  const { services, paymentServiceId, payService, back } = useFinAi()
  const service = useMemo(() => services.find((s) => s.id === paymentServiceId), [services, paymentServiceId])
  const [showSuccess, setShowSuccess] = useState(false)

  function handlePay() {
    setShowSuccess(true)
  }

  return (
    <>
    <ChatShell title="Paiement" onBack={back}>
      <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-4">
        <p className="text-pretty leading-relaxed text-foreground">
          Votre fonds pour {service?.name ?? "ce service"} est prêt. Confirmez-vous le paiement ?
        </p>
      </div>

      <div className="mt-5 rounded-2xl bg-card p-5 shadow-sm ring-1 ring-border">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full bg-info">
            <Wallet className="size-5 text-info-foreground" strokeWidth={2} />
          </span>
          <span>
            <span className="block font-heading font-bold text-foreground">{service?.name ?? "Service"}</span>
            <span className="block text-sm text-muted-foreground">Depuis le solde gelé</span>
          </span>
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Montant à payer</p>
          <p className="mt-1 font-heading text-3xl font-extrabold text-foreground">
            {service?.amount ?? 0} {service?.currency ?? "USD"}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <Button
          type="button"
          onClick={handlePay}
          className="h-12 rounded-2xl bg-primary font-heading text-base font-bold text-primary-foreground hover:bg-primary/90"
        >
          Confirmer le paiement
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={back}
          className="h-12 rounded-2xl border-2 border-primary bg-transparent font-heading text-base font-bold text-primary hover:bg-primary/5"
        >
          Annuler
        </Button>
      </div>
    </ChatShell>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40">
          <div className="w-full max-w-[420px] rounded-t-[28px] bg-card px-6 pb-8 pt-3 shadow-2xl">
            <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-border" />
            <div className="flex flex-col items-center text-center">
              <span className={cn("flex size-16 items-center justify-center rounded-full bg-success ring-8 ring-success/40")}>
                <Check className="size-8 text-success-foreground" strokeWidth={3} />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-foreground">Paiement effectué</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service?.amount ?? 0} {service?.currency ?? "USD"} ont été prélevés depuis votre solde gelé pour{" "}
                {service?.name ?? "ce service"}.
              </p>
            </div>

            <Button
              type="button"
              onClick={payService}
              className="mt-6 h-12 w-full rounded-2xl bg-primary font-heading text-base font-bold text-primary-foreground hover:bg-primary/90"
            >
              Retour à l&apos;accueil
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
