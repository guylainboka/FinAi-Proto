"use client"

import { Home, Plus, User } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

export function BottomNav({ active }: { active?: "home" | "account" }) {
  const { goHome, navigate, startProtectionFlow } = useFinAi()

  return (
    <div className="shrink-0 bg-background px-6 pb-6 pt-2">
      <div className="relative flex items-center justify-between rounded-full bg-primary px-10 py-3.5 shadow-lg shadow-primary/30">
        <button type="button" onClick={goHome} aria-label="Accueil" className="flex items-center justify-center">
          <Home
            className={cn("size-6 text-primary-foreground", active === "home" ? "opacity-100" : "opacity-70")}
            strokeWidth={2.2}
          />
        </button>

        <button
          type="button"
          onClick={startProtectionFlow}
          aria-label="Protéger un service"
          className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent shadow-lg shadow-accent/40 ring-4 ring-background"
        >
          <Plus className="size-7 text-accent-foreground" strokeWidth={2.5} />
        </button>

        <button
          type="button"
          onClick={() => navigate("account")}
          aria-label="Compte"
          className="flex items-center justify-center"
        >
          <User
            className={cn("size-6 text-primary-foreground", active === "account" ? "opacity-100" : "opacity-70")}
            strokeWidth={2.2}
          />
        </button>
      </div>
    </div>
  )
}
