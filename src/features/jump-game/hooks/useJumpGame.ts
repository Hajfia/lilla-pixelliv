import { useCallback, useEffect, useRef, useState } from "react"
import { drawWorld } from "../utils/drawWorld"
import { createWorld, hitsRainbow, jumpWorld, stepWorld } from "../utils/jumpWorld"
import { useGameImages } from "./useGameImages"

type JumpGameStatus = "ready" | "playing" | "over"

const JUMP_KEYS = new Set(["ArrowUp", " "])
const MAX_FRAME_SECONDS = 1 / 30

export const useJumpGame = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const worldRef = useRef(createWorld())
  const [status, setStatus] = useState<JumpGameStatus>("ready")
  const [score, setScore] = useState(0)

  const images = useGameImages()

  const draw = useCallback(() => {
    const context = canvasRef.current?.getContext("2d")
    if (context && images) drawWorld(context, worldRef.current, images)
  }, [images])

  const start = useCallback(() => {
    worldRef.current = createWorld()
    setScore(0)
    setStatus("playing")
  }, [])

  const press = useCallback(() => {
    if (status === "playing") worldRef.current = jumpWorld(worldRef.current)
    else start()
  }, [status, start])

  useEffect(() => {
    draw()
  }, [draw])

  useEffect(() => {
    if (status !== "playing") return

    let frame = 0
    let last = performance.now()

    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, MAX_FRAME_SECONDS)
      last = now
      worldRef.current = stepWorld(worldRef.current, seconds)
      setScore(worldRef.current.score)
      draw()

      if (hitsRainbow(worldRef.current)) {
        setStatus("over")
        return
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [status, draw])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!JUMP_KEYS.has(event.key)) return
      if (event.key === " " && event.target instanceof HTMLButtonElement) return
      event.preventDefault()
      if (!event.repeat) press()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [press])

  return { canvasRef, status, score, press, restart: start }
}
