"use client"

import { useState } from "react"
import { ArrowLeft, Fingerprint, KeyRound, ShieldAlert, SmartphoneNfc } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

const TOGGLES = [
  { id: "biometric", icon: Fingerprint, label: "Connexion biométrique", desc: "Utiliser l'empreinte ou Face ID" },
  { id: "otp", icon: SmartphoneNfc, label: "Vérification en deux étapes", desc: "Code envoyé par SMS" },
  { id: "alerts", icon: ShieldAlert, label: "Alertes de connexion", desc: "Être notifié à chaque nouvel appareil" },
] as const

export function SecurityScreen() {
  const { back } = useFinAi()
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    biometric: true,
    otp: true,
    alerts: false,
  })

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
          <h1 className="font-heading text-xl font-bold">Sécurité et confidentialité</h1>
        </button>
      </div>

      <div className="no-scrollbar relative z-10 -mt-5 flex-1 overflow-y-auto rounded-t-[28px] bg-background px-5 pt-6 pb-8">
        <h2 className="font-heading text-lg font-bold text-foreground">Protection du compte</h2>

        <div className="mt-3 flex flex-col gap-3">
          {TOGGLES.map(({ id, icon: Icon, label, desc }) => (
            <div
              key={id}
              className="flex items-center justify-between rounded-2xl bg-card px-4 py-4 shadow-sm ring-1 ring-border"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-info">
                  <Icon className="size-5 text-info-foreground" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={enabled[id]}
                aria-label={label}
                onClick={() => setEnabled((prev) => ({ ...prev, [id]: !prev[id] }))}
                className={cn(
                  "relative h-6 w-11 shrink-0 rounded-full transition-colors",
                  enabled[id] ? "bg-primary" : "bg-muted",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 size-5 rounded-full bg-card shadow transition-transform",
                    enabled[id] ? "left-5" : "left-0.5",
                  )}
                />
              </button>
            </div>
          ))}
        </div>

        <h2 className="mt-7 font-heading text-lg font-bold text-foreground">Mot de passe</h2>
        <button
          type="button"
          className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-card px-4 py-4 text-left shadow-sm ring-1 ring-border"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-warning">
            <KeyRound className="size-5 text-warning-foreground" strokeWidth={2} />
          </span>
          <span className="font-heading text-sm font-bold text-foreground">Changer le mot de passe</span>
        </button>
      </div>
    </div>
  )
}
