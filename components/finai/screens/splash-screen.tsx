"use client"

import Image from "next/image"
import { useEffect } from "react"
import { useFinAi } from "@/lib/finai/store"

export function SplashScreen() {
  const { navigate } = useFinAi()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("onboarding")
    }, 1800)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-primary px-8">
      <div className="relative h-24 w-24">
        <Image
          src="/finai/logo-icon.png"
          alt="Logo FinAI Agent"
          fill
          sizes="96px"
          className="object-contain drop-shadow-lg"
          priority
        />
      </div>
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-primary-foreground">FinAi Agent</h1>
        <p className="text-sm font-medium text-primary-foreground/80">Votre assistant financier intelligent</p>
      </div>
    </div>
  )
}
