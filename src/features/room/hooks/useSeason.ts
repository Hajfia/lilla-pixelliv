import { getTestFrame } from "../utils/frame"
import { getSeason } from "../utils/season"
import { useNow } from "./useNow"

export const useSeason = () => {
  const now = useNow()
  const testFrame = getTestFrame()
  if (testFrame === "december") return "winter"
  return testFrame ?? getSeason(now)
}
