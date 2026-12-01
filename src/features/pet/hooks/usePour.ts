import { useEffect, useState } from "react"
import { usePetStore, type BowlLevel } from "../store/petStore"

export type PourPhase = "rest" | "lift" | "tilt" | "pour" | "lower"

type PourStep = {
    phase: PourPhase
    ms: number
    bowl?: BowlLevel
}

const POUR_STEPS: PourStep[] = [
    { phase: "lift", ms:560 },
    { phase: "tilt", ms:120 },
    { phase: "pour", ms:500 },
    { phase: "pour", ms:400, bowl: "half" },
    { phase: "pour", ms:500, bowl: "full" },
    { phase: "tilt", ms:120 },
    { phase: "lower", ms:560 },
]

export const usePour = () => {
    const [step, setStep] = useState<number | null>(null)
    const setBowl = usePetStore((state) => state.setBowl)

    useEffect(() => {
        if (step === null) return
        const { bowl, ms } = POUR_STEPS[step]
        if (bowl) setBowl(bowl)
            const timer = window.setTimeout(() => {
        setStep(step +1 < POUR_STEPS.length ? step +1 : null)
    }, ms)
     return () => window.clearTimeout(timer)
}, [step, setBowl])

const startPour = () => {
    if (step === null) setStep(0)
}

const phase: PourPhase = step === null ? "rest" : POUR_STEPS[step].phase
  return { phase, startPour }
}
