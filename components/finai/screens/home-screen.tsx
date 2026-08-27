"use client"

import Image from "next/image"
import { useState } from "react"
import { Bell, CalendarClock, FileText, PiggyBank, User, ArrowRight, Sparkles } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"
import { BottomNav } from "@/components/finai/bottom-nav"
import { cn } from "@/lib/utils"

function formatAmount(value: number) {
  return new Intl.NumberFormat("fr-FR").format(value)
}

export function HomeScreen() {
  const { navigate, startProtectionFlow, frozen, toFreeze, notifications } = useFinAi()
  const [promoIndex, setPromoIndex] = useState(0)
  const hasUnread = notifications.some((n) => n.highlighted)

  return (
    <div className="flex h-full w-full flex-col">
      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-4 pt-6">
        <div className="flex items-center justify-between">
          <div className="relative h-9 w-9">
            <Image src="/finai/logo-icon.png" alt="FinAI" fill sizes="36px" className="object-contain" />
          </div>
          <button
            type="button"
            onClick={() => navigate("notifications")}
            aria-label="Notifications"
            className="relative flex size-10 items-center justify-center rounded-full bg-card shadow-sm"
          >
            <Bell className="size-5 text-foreground" strokeWidth={2} />
            {hasUnread && (
              <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-accent ring-2 ring-card" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate("account")}
          className="mt-5 flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-left shadow-sm"
        >
          <span className="flex size-11 items-center justify-center rounded-full bg-foreground">
            <User className="size-5 text-background" strokeWidth={2} />
          </span>
          <span>
            <span className="block text-sm text-muted-foreground">Hello guylain</span>
            <span className="block font-heading text-lg font-bold text-foreground">Bon Retour !!</span>
          </span>
        </button>

        <div className="mt-5 rounded-3xl bg-primary p-5">
          <p className="text-sm font-medium text-primary-foreground/75">Solde FinAi agent</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-accent/90 p-4">
              <p className="text-xs font-medium text-accent-foreground/80">montant gelé</p>
              <p className="mt-2 font-heading text-lg font-bold text-accent-foreground">
                {formatAmount(frozen.cdf)} <span className="text-sm font-semibold">CDF</span>
              </p>
              <p className="font-heading text-lg font-bold text-accent-foreground">
                {formatAmount(frozen.usd)} <span className="text-sm font-semibold">USD</span>
              </p>
            </div>
            <div className="rounded-2xl bg-accent/90 p-4">
              <p className="text-xs font-medium text-accent-foreground/80">montant à geler</p>
              <p className="mt-2 font-heading text-lg font-bold text-accent-foreground">
                {formatAmount(toFreeze.cdf)} <span className="text-sm font-semibold">CDF</span>
              </p>
              <p className="font-heading text-lg font-bold text-accent-foreground">
                {formatAmount(toFreeze.usd)} <span className="text-sm font-semibold">USD</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate("history")}
            className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary-foreground/90"
          >
            Mes transactions Finai
            <ArrowRight className="size-4" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-foreground">Nos services</h2>
          <button
            type="button"
            onClick={() => navigate("history")}
            className="text-sm font-semibold text-accent"
          >
            Voir tous
          </button>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={startProtectionFlow}
            className="flex flex-col items-center gap-2 rounded-2xl bg-card p-3 text-center shadow-sm"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-info">
              <CalendarClock className="size-5 text-info-foreground" strokeWidth={2} />
            </span>
            <span className="text-xs font-medium leading-tight text-foreground">configurer mes échéances</span>
          </button>
          <button
            type="button"
            onClick={() => navigate("history")}
            className="flex flex-col items-center gap-2 rounded-2xl bg-card p-3 text-center shadow-sm"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-success">
              <FileText className="size-5 text-success-foreground" strokeWidth={2} />
            </span>
            <span className="text-xs font-medium leading-tight text-foreground">historique</span>
          </button>
          <button
            type="button"
            onClick={() => navigate("freeze-funds")}
            className="flex flex-col items-center gap-2 rounded-2xl bg-card p-3 text-center shadow-sm"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-warning">
              <PiggyBank className="size-5 text-warning-foreground" strokeWidth={2} />
            </span>
            <span className="text-xs font-medium leading-tight text-foreground">geler un fond</span>
          </button>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-primary p-5">
          <Sparkles className="absolute -right-2 -top-2 size-24 text-primary-foreground/10" strokeWidth={1} />
          <p className="font-heading text-lg font-bold text-primary-foreground">Optimisez vos finances</p>
          <p className="mt-1 max-w-[85%] text-sm leading-relaxed text-primary-foreground/85">
            Découvrez nos nouvelles offres d&apos;épargne et faites fructifier votre argent.
          </p>
          <button
            type="button"
            onClick={() => navigate("freeze-funds")}
            className="mt-3 rounded-full bg-card px-4 py-2 text-sm font-bold text-primary"
          >
            Découvrir
          </button>
          <div className="mt-3 flex items-center gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                type="button"
                aria-label={`Aller à la diapositive ${i + 1}`}
                onClick={() => setPromoIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === promoIndex ? "w-5 bg-primary-foreground" : "w-1.5 bg-primary-foreground/40",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  )
}
