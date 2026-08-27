"use client"

import { useState } from "react"
import { ArrowLeft, ChevronDown, Mail, MessageCircle, Phone } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"
import { cn } from "@/lib/utils"

const FAQ = [
  {
    q: "Comment fonctionne le gel de fonds ?",
    a: "FinAI met de côté le montant nécessaire dès votre prochain dépôt pour que vous ne soyez jamais à découvert lors du prélèvement d'un service protégé.",
  },
  {
    q: "Puis-je annuler la protection d'un service ?",
    a: "Oui, rendez-vous sur la fiche du service depuis l'accueil et désactivez la protection à tout moment.",
  },
  {
    q: "Que se passe-t-il si je n'ai pas assez de solde ?",
    a: "L'assistant vous notifie à l'avance et propose des ajustements pour éviter tout rejet de paiement.",
  },
]

const CONTACTS = [
  { icon: MessageCircle, label: "Discuter avec l'assistant" },
  { icon: Mail, label: "support@finai.app" },
  { icon: Phone, label: "+243 900 000 000" },
] as const

export function HelpScreen() {
  const { back } = useFinAi()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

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
          <h1 className="font-heading text-xl font-bold">Aide et support</h1>
        </button>
      </div>

      <div className="no-scrollbar relative z-10 -mt-5 flex-1 overflow-y-auto rounded-t-[28px] bg-background px-5 pt-6 pb-8">
        <h2 className="font-heading text-lg font-bold text-foreground">Questions fréquentes</h2>
        <div className="mt-3 flex flex-col gap-2">
          {FAQ.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.q} className="overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-4 py-4 text-left"
                >
                  <span className="font-heading text-sm font-bold text-foreground">{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-muted-foreground transition-transform",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                )}
              </div>
            )
          })}
        </div>

        <h2 className="mt-7 font-heading text-lg font-bold text-foreground">Nous contacter</h2>
        <div className="mt-3 flex flex-col gap-3">
          {CONTACTS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              type="button"
              className="flex items-center gap-3 rounded-2xl bg-card px-4 py-4 text-left shadow-sm ring-1 ring-border"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-secondary">
                <Icon className="size-5 text-secondary-foreground" strokeWidth={2} />
              </span>
              <span className="font-heading text-sm font-bold text-foreground">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
