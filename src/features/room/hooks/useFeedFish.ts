import { useSteps, type Step } from "../../../shared/hooks/useSteps"
import { useRoomStore } from "../store/roomStore"

type FeedStep = Step & {
  feed?: boolean
}

const FEED_STEPS: FeedStep[] = [
  { phase: "lift", ms: 560 },
  { phase: "tilt", ms: 120 },
  { phase: "pour", ms: 1000, feed: true },
  { phase: "tilt", ms: 120 },
  { phase: "lower", ms: 560 },
]

const feedOnPour = ({ feed }: FeedStep) => {
  if (feed) useRoomStore.getState().feedFish()
}

export const useFeedFish = () => {
  const fishFed = useRoomStore((state) => state.fishFed)
  const { phase, start } = useSteps(FEED_STEPS, feedOnPour)

  const startFeeding = () => {
    if (!fishFed) start()
  }

  return { phase, startFeeding }
}
