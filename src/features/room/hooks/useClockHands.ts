import { useEffect, useRef } from "react"
import { drawClockHands, formatTime, type ClockHands } from "../utils/clockHands"
import { useNow } from "./useNow"

export const useClockHands = (hands: ClockHands) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const now = useNow()
  const hours = now.getHours()
  const minutes = now.getMinutes()

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (ctx) drawClockHands(ctx, hours, minutes, hands)
  }, [hours, minutes, hands])

  return { canvasRef, label: `Klockan är ${formatTime(hours, minutes)}` }
}
