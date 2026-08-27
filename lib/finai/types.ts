export type ScreenId =
  | "splash"
  | "onboarding"
  | "home"
  | "notifications"
  | "account"
  | "help"
  | "chat-select-service"
  | "chat-amount"
  | "chat-date"
  | "chat-plan"
  | "chat-payment"
  | "history"
  | "favorites"
  | "freeze-funds"
  | "personal-info"
  | "payment-methods"
  | "security"

export type Currency = "USD" | "CDF"

export interface ServiceItem {
  id: string
  name: string
  protected: boolean
  amount: number
  currency: Currency
  dueDay: number | null
}

export interface NotificationItem {
  id: string
  group: "AUJOURD'HUI" | "HIER"
  icon: "success" | "assistant" | "reminder" | "update"
  title: string
  description: string
  time: string
  highlighted?: boolean
}

export interface ChatDraft {
  serviceId: string | null
  amount: number | null
  dueDay: number | null
}
