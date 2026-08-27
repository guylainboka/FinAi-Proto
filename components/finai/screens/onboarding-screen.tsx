"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

const SLIDES = [
  {
    title: "Gérez vos finances en toute simplicité",
    description: "Suivez vos dépenses et gérez vos comptes CDF et USD en un seul endroit.",
  },
  {
    title: "Protégez vos fonds automatiquement",
    description: "Notre assistant isole chaque mois le montant nécessaire pour vos abonnements et factures.",
  },
  {
    title: "Un assistant IA à votre écoute",
    description: "Discutez avec FinAI pour planifier vos paiements et garder le contrôle de votre budget.",
  },
]

export function OnboardingScreen() {
  const { goHome } = useFinAi()
  const [step, setStep] = useState(0)
  const isLast = step === SLIDES.length - 1

  return (
    <div className="flex h-full w-full flex-col bg-background">
      <div className="flex justify-end px-5 pt-6">
        <button
          type="button"
          onClick={goHome}
          className="font-heading text-sm font-bold text-primary"
        >
          Ignorer
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center">
        <div
          aria-hidden
          className="absolute size-72 rounded-full bg-accent/20 blur-3xl"
        />
        <div className="relative h-40 w-40">
          <Image
            src="/finai/logo-icon.png"
            alt="Logo FinAI Agent"
            fill
            sizes="160px"
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="relative rounded-t-[32px] bg-card px-6 pb-8 pt-8 shadow-[0_-8px_30px_-15px_rgba(15,27,51,0.25)]">
        <h2 className="font-heading text-balance text-2xl font-bold leading-snug text-foreground">
          {SLIDES[step].title}
        </h2>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{SLIDES[step].description}</p>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Étapes d'introduction">
            {SLIDES.map((slide, i) => (
              <span
                key={slide.title}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === step ? "w-6 bg-primary" : "w-2 bg-primary/20",
                )}
              />
            ))}
          </div>

          <Button
            type="button"
            onClick={() => (isLast ? goHome() : setStep((s) => s + 1))}
            className="h-12 rounded-2xl bg-primary px-6 font-heading text-base font-bold text-primary-foreground hover:bg-primary/90"
          >
            {isLast ? "Commencer" : "Suivant"}
            <ArrowRight className="ml-1 size-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
