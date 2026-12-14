import { useSteps, type Step } from "../../../shared/hooks/useSteps"
import { usePetStore, type BowlLevel } from "../store/petStore"

type PourStep = Step & {
    bowl?: BowlLevel
}

const POUR_STEPS: PourStep[] = [
    { phase: "lift", ms: 560 },
    { phase: "tilt", ms: 120 },
    { phase: "pour", ms: 500 },
    { phase: "pour", ms: 400, bowl: "half" },
    { phase: "pour", ms: 500, bowl: "full" },
    { phase: "tilt", ms: 120 },
    { phase: "lower", ms: 560 },
]

const fillBowl = ({ bowl }: PourStep) => {
    if (bowl) usePetStore.getState().setBowl(bowl)
}

const callToBowl = () => usePetStore.getState().goEat()

export const usePour = () => useSteps(POUR_STEPS, fillBowl, callToBowl)
