import leftDaySummer from "../assets/images/window2-day.png"
import leftNightSummer from "../assets/images/window1-night.png"
import rightDaySummer from "../assets/images/window1-day.png"
import rightNightSummer from "../assets/images/window2-night.png"
import leftDaySpring from "../assets/images/window2-day-spring.png"
import leftNightSpring from "../assets/images/window1-night-spring.png"
import rightDaySpring from "../assets/images/window1-day-spring.png"
import rightNightSpring from "../assets/images/window2-night-spring.png"
import leftDayAutumn from "../assets/images/window2-day-autumn.png"
import leftNightAutumn from "../assets/images/window1-night-autumn.png"
import rightDayAutumn from "../assets/images/window1-day-autumn.png"
import rightNightAutumn from "../assets/images/window2-night-autumn.png"
import leftDayWinter from "../assets/images/window2-day-winter.png"
import leftNightWinter from "../assets/images/window1-night-winter.png"
import rightDayWinter from "../assets/images/window1-day-winter.png"
import rightNightWinter from "../assets/images/window2-night-winter.png"
import type { Season } from "./season"

type WindowImages = {
  day: string
  night: string
}

export const WINDOW_IMAGES: Record<Season, { left: WindowImages; right: WindowImages }> = {
  spring: {
    left: { day: leftDaySpring, night: leftNightSpring },
    right: { day: rightDaySpring, night: rightNightSpring },
  },
  summer: {
    left: { day: leftDaySummer, night: leftNightSummer },
    right: { day: rightDaySummer, night: rightNightSummer },
  },
  autumn: {
    left: { day: leftDayAutumn, night: leftNightAutumn },
    right: { day: rightDayAutumn, night: rightNightAutumn },
  },
  winter: {
    left: { day: leftDayWinter, night: leftNightWinter },
    right: { day: rightDayWinter, night: rightNightWinter },
  },
}
