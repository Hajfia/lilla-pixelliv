import { getSeason, type Season } from "./season"

export type Frame = Season | "december"

const FRAMES: readonly Frame[] = ["spring", "summer", "autumn", "winter", "december"]

const isFrame = (value: string | null): value is Frame =>
  FRAMES.some((frame) => frame === value)

export const getFrame = (date: Date): Frame => {
  if (date.getMonth() === 11) return "december"
  return getSeason(date)
}

export const getTestFrame = (): Frame | null => {
  const value = new URLSearchParams(window.location.search).get("frame")
  return isFrame(value) ? value : null
}
