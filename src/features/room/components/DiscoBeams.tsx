import type { CSSProperties } from "react"
import "../assets/scss/DiscoBeams.scss"

type DiscoBeamsProps = {
  on: boolean
  cx: number
  cy: number
  sourceX: number
  sourceY: number
}

const RAY_COUNT = 16
const RAY_WIDTH = 4
const RAY_LENGTH = 420

const createRays = () => {
  const step = 360 / RAY_COUNT

  const stops = Array.from({ length: RAY_COUNT }, (_, index) => {
    const start = index * step
    const hue = Math.round((index * 360) / RAY_COUNT)
    return `hsl(${hue} 100% 75%) ${start}deg ${start + RAY_WIDTH}deg, transparent ${start + RAY_WIDTH}deg ${start + step}deg`
  })

  return `conic-gradient(${stops.join(", ")})`
}

const rays = createRays()

const DiscoBeams = ({ on, cx, cy, sourceX, sourceY }: DiscoBeamsProps) => {
  const spotLength = Math.hypot(cx - sourceX, cy - sourceY)
  const spotAngle = Math.atan2(cy - sourceY, cx - sourceX)

  const style = {
    "--cx": cx,
    "--cy": cy,
    "--source-x": sourceX,
    "--source-y": sourceY,
    "--spot-length": spotLength,
    "--spot-angle": `${spotAngle}rad`,
    "--ray-length": RAY_LENGTH,
    "--rays": rays,
  } as CSSProperties

  return (
    <div className={`disco-beams${on ? " disco-beams--on" : ""}`} style={style} aria-hidden="true">
      <div className="disco-beams__spot" />
      <div className="disco-beams__rays" />
      <div className="disco-beams__halo" />
    </div>
  )
}

export default DiscoBeams
