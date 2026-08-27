"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"
import type { ChatDraft, Currency, NotificationItem, ScreenId, ServiceItem } from "./types"

interface FinAiState {
  screen: ScreenId
  history: ScreenId[]
  services: ServiceItem[]
  notifications: NotificationItem[]
  chatDraft: ChatDraft
  frozen: { cdf: number; usd: number }
  toFreeze: { cdf: number; usd: number }
  paymentServiceId: string | null
}

interface FinAiContextValue extends FinAiState {
  navigate: (screen: ScreenId) => void
  back: () => void
  goHome: () => void
  startProtectionFlow: () => void
  setDraftService: (serviceId: string) => void
  setDraftAmount: (amount: number) => void
  setDraftDueDay: (day: number) => void
  confirmProtection: () => void
  openPayment: (serviceId: string) => void
  payService: () => void
  freezeFunds: (amount: number, currency: Currency) => void
  markNotificationsRead: () => void
  logout: () => void
}

const INITIAL_SERVICES: ServiceItem[] = [
  { id: "canal", name: "Canal +", protected: true, amount: 15, currency: "USD", dueDay: 12 },
  { id: "aezy", name: "Aezy tv", protected: false, amount: 0, currency: "USD", dueDay: null },
  { id: "gravity", name: "gravity connecté", protected: false, amount: 0, currency: "USD", dueDay: null },
  { id: "orange-energie", name: "Orange énergie", protected: true, amount: 85.5, currency: "USD", dueDay: 28 },
  { id: "forfait-orange", name: "Forfait orange", protected: false, amount: 0, currency: "USD", dueDay: null },
]

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    group: "AUJOURD'HUI",
    icon: "success",
    title: "Paiement Canal+ réussi",
      description: "Votre abonnement mensuel de 19.99 USD a été prélevé avec succès sur",
    time: "09:41",
  },
  {
    id: "n2",
    group: "AUJOURD'HUI",
    icon: "assistant",
    title: "Nouveau message de l'assistant",
    description: "J'ai analysé vos dépenses récentes. Vous pourriez économiser 45 USD ce…",
    time: "",
    highlighted: true,
  },
  {
    id: "n3",
    group: "HIER",
    icon: "reminder",
    title: "Rappel : Paiement demain",
    description: "N'oubliez pas que votre facture d'électricité de 85.50 USD sera prélevée",
    time: "18:30",
  },
  {
    id: "n4",
    group: "HIER",
    icon: "update",
    title: "Mise à jour du système",
    description: "L'application a été mise à jour avec de nouvelles fonctionnalités…",
    time: "08:00",
  },
]

const FinAiContext = createContext<FinAiContextValue | null>(null)

export function FinAiProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<ScreenId>("splash")
  const [history, setHistory] = useState<ScreenId[]>([])
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES)
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS)
  const [chatDraft, setChatDraft] = useState<ChatDraft>({ serviceId: null, amount: null, dueDay: null })
  const [paymentServiceId, setPaymentServiceId] = useState<string | null>(null)
  const [frozen, setFrozen] = useState({ cdf: 20000, usd: 123 })
  const [toFreeze, setToFreeze] = useState({ cdf: 23000, usd: 825 })

  const navigate = useCallback((next: ScreenId) => {
    setHistory((h) => [...h, screen])
    setScreen(next)
  }, [screen])

  const back = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) {
        setScreen("home")
        return h
      }
      const copy = [...h]
      const prev = copy.pop() as ScreenId
      setScreen(prev)
      return copy
    })
  }, [])

  const goHome = useCallback(() => {
    setHistory([])
    setScreen("home")
  }, [])

  const startProtectionFlow = useCallback(() => {
    setChatDraft({ serviceId: null, amount: null, dueDay: null })
    setHistory((h) => [...h, screen])
    setScreen("chat-select-service")
  }, [screen])

  const setDraftService = useCallback((serviceId: string) => {
    setChatDraft((d) => ({ ...d, serviceId }))
  }, [])

  const setDraftAmount = useCallback((amount: number) => {
    setChatDraft((d) => ({ ...d, amount }))
  }, [])

  const setDraftDueDay = useCallback((day: number) => {
    setChatDraft((d) => ({ ...d, dueDay: day }))
  }, [])

  const confirmProtection = useCallback(() => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === chatDraft.serviceId
          ? { ...s, protected: true, amount: chatDraft.amount ?? s.amount, dueDay: chatDraft.dueDay ?? s.dueDay }
          : s,
      ),
    )
    setToFreeze((tf) => ({ ...tf, usd: tf.usd + (chatDraft.amount ?? 0) }))
    setHistory([])
    setScreen("home")
  }, [chatDraft])

  const openPayment = useCallback(
    (serviceId: string) => {
      setPaymentServiceId(serviceId)
      setHistory((h) => [...h, screen])
      setScreen("chat-payment")
    },
    [screen],
  )

  const payService = useCallback(() => {
    const svc = services.find((s) => s.id === paymentServiceId)
    if (svc) {
      setFrozen((f) => ({ ...f, usd: Math.max(0, f.usd - svc.amount) }))
      setToFreeze((tf) => ({ ...tf, usd: Math.max(0, tf.usd - svc.amount) }))
    }
    setHistory([])
    setScreen("home")
  }, [paymentServiceId, services])

  const freezeFunds = useCallback((amount: number, currency: Currency) => {
    setFrozen((f) => ({ ...f, [currency.toLowerCase()]: f[currency.toLowerCase() as "cdf" | "usd"] + amount }))
    setToFreeze((tf) => ({
      ...tf,
      [currency.toLowerCase()]: Math.max(0, tf[currency.toLowerCase() as "cdf" | "usd"] - amount),
    }))
    setNotifications((prev) => [
      {
        id: `n${Date.now()}`,
        group: "AUJOURD'HUI",
        icon: "success",
        title: "Fonds gelés avec succès",
        description: `Vous avez gelé ${amount} ${currency} depuis votre solde disponible.`,
        time: new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(new Date()),
      },
      ...prev,
    ])
    setHistory([])
    setScreen("home")
  }, [])

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, highlighted: false })))
  }, [])

  const logout = useCallback(() => {
    setHistory([])
    setScreen("onboarding")
  }, [])

  const value = useMemo<FinAiContextValue>(
    () => ({
      screen,
      history,
      services,
      notifications,
      chatDraft,
      frozen,
      toFreeze,
      paymentServiceId,
      navigate,
      back,
      goHome,
      startProtectionFlow,
      setDraftService,
      setDraftAmount,
      setDraftDueDay,
      confirmProtection,
      openPayment,
      payService,
      freezeFunds,
      markNotificationsRead,
      logout,
    }),
    [
      screen,
      history,
      services,
      notifications,
      chatDraft,
      frozen,
      toFreeze,
      paymentServiceId,
      navigate,
      back,
      goHome,
      startProtectionFlow,
      setDraftService,
      setDraftAmount,
      setDraftDueDay,
      confirmProtection,
      openPayment,
      payService,
      freezeFunds,
      markNotificationsRead,
      logout,
    ],
  )

  return <FinAiContext.Provider value={value}>{children}</FinAiContext.Provider>
}

export function useFinAi() {
  const ctx = useContext(FinAiContext)
  if (!ctx) throw new Error("useFinAi must be used within FinAiProvider")
  return ctx
}
