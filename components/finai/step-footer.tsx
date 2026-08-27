"use client"

import { Button } from "@/components/ui/button"

export function StepFooter({
  onBack,
  onContinue,
  continueLabel = "Continue",
  backLabel = "Precedent",
  continueDisabled,
}: {
  onBack: () => void
  onContinue: () => void
  continueLabel?: string
  backLabel?: string
  continueDisabled?: boolean
}) {
  return (
    <div className="flex gap-3">
      <Button
        type="button"
        variant="outline"
        onClick={onBack}
        className="h-12 flex-1 rounded-2xl border-2 border-primary bg-transparent font-heading text-base font-bold text-primary hover:bg-primary/5"
      >
        {backLabel}
      </Button>
      <Button
        type="button"
        onClick={onContinue}
        disabled={continueDisabled}
        className="h-12 flex-1 rounded-2xl bg-primary font-heading text-base font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
      >
        {continueLabel}
      </Button>
    </div>
  )
}
