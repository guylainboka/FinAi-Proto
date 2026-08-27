"use client"

import { useEffect } from "react"
import { ArrowLeft, Bell, CheckCircle2, RefreshCcw, Sparkles } from "lucide-react"
import { useFinAi } from "@/lib/finai/store"
import type { NotificationItem } from "@/lib/finai/types"
import { cn } from "@/lib/utils"

const ICONS: Record<NotificationItem["icon"], typeof CheckCircle2> = {
  success: CheckCircle2,
  assistant: Sparkles,
  reminder: Bell,
  update: RefreshCcw,
}

const ICON_STYLES: Record<NotificationItem["icon"], string> = {
  success: "bg-success text-success-foreground",
  assistant: "bg-accent text-accent-foreground",
  reminder: "bg-warning text-warning-foreground",
  update: "bg-info text-info-foreground",
}

export function NotificationsScreen() {
  const { notifications, back, markNotificationsRead } = useFinAi()

  useEffect(() => {
    markNotificationsRead()
  }, [markNotificationsRead])

  const groups = notifications.reduce<Record<string, NotificationItem[]>>((acc, n) => {
    acc[n.group] = acc[n.group] ? [...acc[n.group], n] : [n]
    return acc
  }, {})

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
          <h1 className="font-heading text-xl font-bold">Notifications</h1>
        </button>
      </div>

      <div className="no-scrollbar relative z-10 -mt-5 flex-1 overflow-y-auto rounded-t-[28px] bg-background px-5 pt-6 pb-8">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group} className="mb-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">{group}</p>
            <div className="flex flex-col gap-3">
              {items.map((item) => {
                const Icon = ICONS[item.icon]
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "flex items-start gap-3 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border",
                      item.highlighted && "ring-2 ring-accent",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full",
                        ICON_STYLES[item.icon],
                      )}
                    >
                      <Icon className="size-5" strokeWidth={2} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate font-heading text-sm font-bold text-foreground">{item.title}</h3>
                        {item.time && (
                          <span className="shrink-0 text-xs text-muted-foreground">{item.time}</span>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
