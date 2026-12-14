import frameSpring from "../assets/images/frame-spring.png"
import frameSummer from "../assets/images/frame-summer.png"
import frameAutumn from "../assets/images/frame-autumn.png"
import frameWinter from "../assets/images/frame-winter.png"
import frameDecember from "../assets/images/frame-december.png"
import type { Frame } from "./frame"

type FrameImage = { src: string; frames?: undefined } | { src: string; frames: number; duration: number }

export const FRAME_IMAGES: Record<Frame, FrameImage> = {
  spring: { src: frameSpring },
  summer: { src: frameSummer, frames: 12, duration: 1260 },
  autumn: { src: frameAutumn },
  winter: { src: frameWinter },
  december: { src: frameDecember, frames: 3, duration: 1500 },
}
