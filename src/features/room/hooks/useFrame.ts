import { getFrame, getTestFrame } from "../utils/frame"
import { useNow } from "./useNow"

export const useFrame = () => {
  const now = useNow()
  return getTestFrame() ?? getFrame(now)
}
