"use client"

import { ArrowLeft, Calendar, Mail, MapPin, Phone, User } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"

const FIELDS = [
  { icon: User, label: "Nom complet", value: "Guylain Mabika" },
  { icon: Mail, label: "Adresse e-mail", value: "guylain.mabika@email.com" },
  { icon: Phone, label: "Téléphone", value: "+243 812 345 678" },
  { icon: MapPin, label: "Adresse", value: "Kinshasa, RD Congo" },
  { icon: Calendar, label: "Membre depuis", value: "Janvier 2024" },
] as const

export function PersonalInfoScreen() {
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
          <h1 className="font-heading text-xl font-bold">Informations personnelles</h1>
        </button>
      </div>

      <div className="no-scrollbar relative z-10 -mt-5 flex-1 overflow-y-auto rounded-t-[28px] bg-background px-5 pt-6 pb-8">
        <div className="flex flex-col items-center gap-3 py-2">
          <span className="flex size-20 items-center justify-center rounded-full bg-primary">
            <User className="size-9 text-primary-foreground" strokeWidth={2} />
          </span>
          <button type="button" className="text-sm font-semibold text-accent">
            Modifier la photo
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {FIELDS.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl bg-card px-4 py-4 shadow-sm ring-1 ring-border"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-info">
                <Icon className="size-5 text-info-foreground" strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="truncate font-heading text-sm font-bold text-foreground">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mt-6 flex w-full items-center justify-center rounded-2xl bg-primary py-3.5 font-heading text-sm font-bold text-primary-foreground"
        >
          Enregistrer les modifications
        </button>
      </div>
    </div>
  )
}
