"use client"

import { ChevronRight, CircleHelp, LogOut, Shield, User, Wallet } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"
import { BottomNav } from "@/components/finai/bottom-nav"
import type { ScreenId } from "@/lib/finai/types"

const MENU = [
  { icon: User, label: "Informations personnelles", screen: "personal-info" as ScreenId },
  { icon: Wallet, label: "Moyens de paiement", screen: "payment-methods" as ScreenId },
  { icon: Shield, label: "Sécurité et confidentialité", screen: "security" as ScreenId },
] as const

export function AccountScreen() {
  const { navigate, logout } = useFinAi()

  return (
    <div className="flex h-full w-full flex-col">
      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-4 pt-6">
        <h1 className="font-heading text-2xl font-bold text-foreground">Mon compte</h1>

        <div className="mt-5 flex items-center gap-4 rounded-2xl bg-primary p-5">
          <span className="flex size-14 items-center justify-center rounded-full bg-primary-foreground/15">
            <User className="size-7 text-primary-foreground" strokeWidth={2} />
          </span>
          <div>
            <p className="font-heading text-lg font-bold text-primary-foreground">Guylain Mabika</p>
            <p className="text-sm text-primary-foreground/75">guylain.mabika@email.com</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {MENU.map(({ icon: Icon, label, screen }) => (
            <button
              key={label}
              type="button"
              onClick={() => navigate(screen)}
              className="flex items-center justify-between rounded-2xl bg-card px-4 py-4 text-left shadow-sm ring-1 ring-border"
            >
              <span className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-info">
                  <Icon className="size-5 text-info-foreground" strokeWidth={2} />
                </span>
                <span className="font-heading text-sm font-bold text-foreground">{label}</span>
              </span>
              <ChevronRight className="size-5 text-muted-foreground" strokeWidth={2} />
            </button>
          ))}

          <button
            type="button"
            onClick={() => navigate("help")}
            className="flex items-center justify-between rounded-2xl bg-card px-4 py-4 text-left shadow-sm ring-1 ring-border"
          >
            <span className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-warning">
                <CircleHelp className="size-5 text-warning-foreground" strokeWidth={2} />
              </span>
              <span className="font-heading text-sm font-bold text-foreground">Aide et support</span>
            </span>
            <ChevronRight className="size-5 text-muted-foreground" strokeWidth={2} />
          </button>
        </div>

        <button
          type="button"
          onClick={logout}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-destructive/30 bg-transparent py-3.5 font-heading text-sm font-bold text-destructive"
        >
          <LogOut className="size-4" strokeWidth={2.2} />
          Se déconnecter
        </button>
      </div>

      <BottomNav active="account" />
    </div>
  )
}
