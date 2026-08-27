"use client"

import { FinAiProvider, useFinAi } from "@/lib/finai/store"
import { SplashScreen } from "./screens/splash-screen"
import { OnboardingScreen } from "./screens/onboarding-screen"
import { HomeScreen } from "./screens/home-screen"
import { NotificationsScreen } from "./screens/notifications-screen"
import { AccountScreen } from "./screens/account-screen"
import { HelpScreen } from "./screens/help-screen"
import { SelectServiceScreen } from "./screens/chat/select-service-screen"
import { AmountScreen } from "./screens/chat/amount-screen"
import { DateScreen } from "./screens/chat/date-screen"
import { PlanScreen } from "./screens/chat/plan-screen"
import { PaymentScreen } from "./screens/chat/payment-screen"
import { HistoryScreen } from "./screens/history-screen"
import { FreezeFundsScreen } from "./screens/freeze-funds-screen"
import { PersonalInfoScreen } from "./screens/personal-info-screen"
import { PaymentMethodsScreen } from "./screens/payment-methods-screen"
import { SecurityScreen } from "./screens/security-screen"

function ScreenSwitch() {
  const { screen } = useFinAi()

  switch (screen) {
    case "splash":
      return <SplashScreen />
    case "onboarding":
      return <OnboardingScreen />
    case "home":
      return <HomeScreen />
    case "notifications":
      return <NotificationsScreen />
    case "account":
      return <AccountScreen />
    case "help":
      return <HelpScreen />
    case "chat-select-service":
      return <SelectServiceScreen />
    case "chat-amount":
      return <AmountScreen />
    case "chat-date":
      return <DateScreen />
    case "chat-plan":
      return <PlanScreen />
    case "chat-payment":
      return <PaymentScreen />
    case "history":
    case "favorites":
      return <HistoryScreen />
    case "freeze-funds":
      return <FreezeFundsScreen />
    case "personal-info":
      return <PersonalInfoScreen />
    case "payment-methods":
      return <PaymentMethodsScreen />
    case "security":
      return <SecurityScreen />
    default:
      return <HomeScreen />
  }
}

export function FinAiApp() {
  return (
    <FinAiProvider>
      <div className="flex min-h-dvh w-full items-center justify-center bg-[#dbe3f7] p-0 sm:p-6">
        <div className="relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-background shadow-2xl sm:h-[900px] sm:max-h-[900px] sm:rounded-[2.5rem] sm:border-8 sm:border-foreground/90">
          <div className="relative flex h-full w-full flex-col overflow-hidden">
            <ScreenSwitch />
          </div>
        </div>
      </div>
    </FinAiProvider>
  )
}
