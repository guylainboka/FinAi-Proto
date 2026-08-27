"use client"

import { useState } from "react"
import { Check, Landmark } from "lucide-react"
import { ChatShell } from "@/components/finai/chat-shell"
import { StepFooter } from "@/components/finai/step-footer"
import { Button } from "@/components/ui/button"
import { useFinAi } from "@/lib/finai/store"
import type { Currency } from "@/lib/finai/types"
import { cn } from "@/lib/utils"

const PRESETS: Record<Currency, number[]> = {
  USD: [10, 25, 50],
  CDF: [5000, 10000, 20000],
}

export function FreezeFundsScreen() {
  const { toFreeze, freezeFunds, back } = useFinAi()
  const [currency, setCurrency] = useState<Currency>("USD")
  const [amount, setAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState("")
  const [showConfirm, setShowConfirm] = useState(false)

  const isPresetSelected = (value: number) => amount === value && customAmount === ""

  const selectCurrency = (next: Currency) => {
    setCurrency(next)
    setAmount(null)
    setCustomAmount("")
  }

  return (
    <>
      <ChatShell
        title="Geler un fonds"
        footer={
          <StepFooter
            onBack={back}
            backLabel="Annuler"
            onContinue={() => setShowConfirm(true)}
            continueDisabled={!amount}
          />
        }
      >
        <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-4">
          <p className="text-pretty leading-relaxed text-foreground">
            Mettons de l&apos;argent de côté. Quelle devise et quel montant souhaitez-vous geler dès votre prochain
            dépôt ?
          </p>
        </div>

        <div className="mt-5 flex gap-3">
          {(["USD", "CDF"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => selectCurrency(c)}
              className={cn(
                "flex-1 rounded-2xl px-4 py-3 text-center font-heading text-sm font-bold shadow-sm ring-1 transition-colors",
                currency === c
                  ? "bg-primary text-primary-foreground ring-primary"
                  : "bg-card text-foreground ring-border",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          Montant actuel à geler : {new Intl.NumberFormat("fr-FR").format(toFreeze[currency.toLowerCase() as "usd" | "cdf"])} {currency}
        </p>

        <div className="mt-3 flex flex-col gap-3">
          {PRESETS[currency].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setCustomAmount("")
                setAmount(value)
              }}
              className={cn(
                "flex items-center justify-between rounded-2xl bg-card px-5 py-4 text-left shadow-sm ring-1 ring-border transition-colors",
                isPresetSelected(value) && "ring-2 ring-primary",
              )}
            >
              <span className="block font-heading text-lg font-bold text-foreground">
                {new Intl.NumberFormat("fr-FR").format(value)} {currency}
              </span>
              <span
                className={cn(
                  "flex size-5 items-center justify-center rounded-full border-2",
                  isPresetSelected(value) ? "border-primary" : "border-muted-foreground/40",
                )}
              >
                {isPresetSelected(value) && <span className="size-2.5 rounded-full bg-primary" />}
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
            placeholder={currency === "USD" ? "Ex: 30.00" : "Ex: 15000"}
            value={customAmount}
            onChange={(e) => {
              const value = e.target.value
              setCustomAmount(value)
              const parsed = Number.parseFloat(value)
              if (!Number.isNaN(parsed) && parsed > 0) {
                setAmount(parsed)
              } else {
                setAmount(null)
              }
            }}
            className="w-full bg-transparent font-heading text-lg font-semibold text-foreground outline-none placeholder:text-muted-foreground placeholder:font-normal"
          />
          <span className="font-heading text-sm font-bold text-muted-foreground">{currency}</span>
        </div>
      </ChatShell>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40">
          <div className="w-full max-w-[420px] rounded-t-[28px] bg-card px-6 pb-8 pt-3 shadow-2xl">
            <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-border" />
            <div className="flex flex-col items-center text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-success ring-8 ring-success/40">
                <Landmark className="size-8 text-success-foreground" strokeWidth={2.4} />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-foreground">Confirmer le gel de fonds</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {new Intl.NumberFormat("fr-FR").format(amount ?? 0)} {currency} seront mis de côté dès votre
                prochain dépôt et ajoutés à votre montant gelé.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Button
                type="button"
                onClick={() => {
                  if (amount) {
                    freezeFunds(amount, currency)
                  }
                  setShowConfirm(false)
                }}
                className="h-12 rounded-2xl bg-primary font-heading text-base font-bold text-primary-foreground hover:bg-primary/90"
              >
                <Check className="mr-1.5 size-4" strokeWidth={2.6} />
                Confirmer le gel
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowConfirm(false)}
                className="h-12 rounded-2xl border-2 border-primary bg-transparent font-heading text-base font-bold text-primary hover:bg-primary/5"
              >
                Modifier
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
