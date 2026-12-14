import { useEffect, useState } from "react"

export type Phase = "rest" | "lift" | "tilt" | "pour" | "lower"

export type Step = {
  phase: Phase
  ms: number
}

export const useSteps = <S extends Step>(steps: S[], onStep: (step: S) => void, onDone?: () => void) => {
  const [index, setIndex] = useState<number | null>(null)

  useEffect(() => {
    if (index === null) return
    const step = steps[index]
    onStep(step)
    const timer = window.setTimeout(() => {
      if (index + 1 < steps.length) {
        setIndex(index + 1)
      } else {
        setIndex(null)
        onDone?.()
      }
    }, step.ms)
    return () => window.clearTimeout(timer)
  }, [index, steps, onStep, onDone])

  const start = () => {
    if (index === null) setIndex(0)
  }

  const phase: Phase = index === null ? "rest" : steps[index].phase
  return { phase, start }
}
