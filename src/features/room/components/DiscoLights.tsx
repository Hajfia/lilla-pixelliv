import { useState, type CSSProperties } from "react"
import "../assets/scss/DiscoLights.scss"

type DiscoLightsProps = {
  on: boolean
}

type Spot = {
  x: number
  y: number
  hue: number
  star: boolean
  duration: number
  delay: number
}

const CLUSTER_COUNT = 28
const SPOTS_PER_CLUSTER = 14
const CLUSTER_RADIUS = 14

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min)

const createSpots = (): Spot[] =>
  Array.from({ length: CLUSTER_COUNT }).flatMap(() => {
    const centerX = randomBetween(20, 620)
    const centerY = randomBetween(20, 320)
    const duration = randomBetween(1400, 2400)
    const delay = randomBetween(0, 2400)

    return Array.from({ length: SPOTS_PER_CLUSTER }, () => ({
      x: Math.round(centerX + randomBetween(-CLUSTER_RADIUS, CLUSTER_RADIUS)),
      y: Math.round(centerY + randomBetween(-CLUSTER_RADIUS, CLUSTER_RADIUS)),
      hue: Math.round(randomBetween(0, 360)),
      star: Math.random() < 0.4,
      duration: Math.round(duration),
      delay: Math.round(delay + randomBetween(0, 500)),
    }))
  })

const DiscoLights = ({ on }: DiscoLightsProps) => {
  const [spots] = useState(createSpots)

  return (
    <div className={`disco-lights${on ? " disco-lights--on" : ""}`} aria-hidden="true">
      {spots.map((spot, index) => (
        <span
          key={index}
          className={`disco-lights__spot${spot.star ? " disco-lights__spot--star" : ""}`}
          style={
            {
              "--x": spot.x,
              "--y": spot.y,
              "--hue": spot.hue,
              "--duration": `${spot.duration}ms`,
              "--delay": `${spot.delay}ms`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

export default DiscoLights
