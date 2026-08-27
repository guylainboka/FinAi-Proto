"use client"

import { ArrowLeft, MoreVertical, Plus, Smartphone, Wallet } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

const METHODS = [
  { id: "m1", icon: Smartphone, name: "Orange Money", detail: "•• •• 4821", primary: true },
  { id: "m2", icon: Smartphone, name: "Airtel Money", detail: "•• •• 1197", primary: false },
  { id: "m3", icon: Wallet, name: "Compte FinAI", detail: "Solde principal", primary: false },
] as const

export function PaymentMethodsScreen() {
  const { back } = useFinAi()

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
          <h1 className="font-heading text-xl font-bold">Moyens de paiement</h1>
        </button>
      </div>

      <div className="no-scrollbar relative z-10 -mt-5 flex-1 overflow-y-auto rounded-t-[28px] bg-background px-5 pt-6 pb-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-foreground">Vos comptes liés</h2>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {METHODS.map(({ id, icon: Icon, name, detail, primary }) => (
            <div
              key={id}
              className={cn(
                "flex items-center justify-between rounded-2xl bg-card px-4 py-4 shadow-sm ring-1 ring-border",
                primary && "ring-2 ring-primary",
              )}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-secondary">
                  <Icon className="size-5 text-secondary-foreground" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-foreground">{name}</p>
                  <p className="text-xs text-muted-foreground">{detail}</p>
                </div>
              </div>
              {primary ? (
                <span className="rounded-full bg-success px-2.5 py-1 text-[11px] font-bold text-success-foreground">
                  Par défaut
                </span>
              ) : (
                <button type="button" aria-label="Options" className="text-muted-foreground">
                  <MoreVertical className="size-5" strokeWidth={2} />
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 py-4 font-heading text-sm font-bold text-primary"
        >
          <Plus className="size-4" strokeWidth={2.4} />
          Ajouter un moyen de paiement
        </button>
      </div>
    </div>
  )
}
