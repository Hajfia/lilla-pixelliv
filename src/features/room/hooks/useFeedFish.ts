import { useEffect, useState } from "react"
import { useRoomStore } from "../store/roomStore"

export type FeedPhase = "rest" | "lift" | "tilt" | "pour" | "lower"

type FeedStep = {
  phase: FeedPhase
  ms: number
  feed?: boolean
}

const FEED_STEPS: FeedStep[] = [
  { phase: "lift", ms: 560 },
  { phase: "tilt", ms: 120 },
  { phase: "pour", ms: 1000, feed: true },
  { phase: "tilt", ms: 120 },
  { phase: "lower", ms: 560 },
]

export const useFeedFish = () => {
  const [step, setStep] = useState<number | null>(null)
  const fishFed = useRoomStore((state) => state.fishFed)
  const feedFish = useRoomStore((state) => state.feedFish)

  useEffect(() => {
    if (step === null) return
    const { feed, ms } = FEED_STEPS[step]
    if (feed) feedFish()
    const timer = window.setTimeout(() => {
      setStep(step + 1 < FEED_STEPS.length ? step + 1 : null)
    }, ms)
    return () => window.clearTimeout(timer)
  }, [step, feedFish])

  const startFeeding = () => {
    if (step === null && !fishFed) setStep(0)
  }

  const phase: FeedPhase = step === null ? "rest" : FEED_STEPS[step].phase
  return { phase, startFeeding }
}
