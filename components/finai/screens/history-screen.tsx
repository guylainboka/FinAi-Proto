"use client"

import { ArrowLeft, ShieldCheck, ShieldOff } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

export function HistoryScreen() {
  const { services, back, openPayment, startProtectionFlow } = useFinAi()

  return (
    <div className="flex h-full flex-col">
      <div className="relative z-0 shrink-0 bg-primary px-5 pb-9 pt-6">
        <button
          type="button"
          onClick={back}
          aria-label="Retour"
          className="flex items-center gap-3 text-primary-foreground"
        >
          <ArrowLeft className="size-6" strokeWidth={2.5} />
          <h1 className="font-heading text-xl font-bold">Mes services</h1>
        </button>
      </div>

      <div className="no-scrollbar relative z-10 -mt-5 flex-1 overflow-y-auto rounded-t-[28px] bg-background px-5 pt-6 pb-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-foreground">Tous les services</h2>
          <button type="button" onClick={startProtectionFlow} className="text-sm font-semibold text-accent">
            + Ajouter
          </button>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex items-center justify-between rounded-2xl bg-card px-4 py-4 shadow-sm ring-1 ring-border"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full",
                    service.protected ? "bg-success" : "bg-muted",
                  )}
                >
                  {service.protected ? (
                    <ShieldCheck className="size-5 text-success-foreground" strokeWidth={2} />
                  ) : (
                    <ShieldOff className="size-5 text-muted-foreground" strokeWidth={2} />
                  )}
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-foreground">{service.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {service.protected
                      ? `${service.amount} ${service.currency} · le ${service.dueDay} du mois`
                      : "Non protégé"}
                  </p>
                </div>
              </div>

              {service.protected ? (
                <button
                  type="button"
                  onClick={() => openPayment(service.id)}
                  className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground"
                >
                  Payer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startProtectionFlow}
                  className="rounded-full bg-info px-3.5 py-1.5 text-xs font-bold text-info-foreground"
                >
                  Protéger
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
