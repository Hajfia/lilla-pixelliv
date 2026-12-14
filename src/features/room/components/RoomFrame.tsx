import type { CSSProperties, ReactNode } from "react"
import SpriteStrip from "../../../shared/components/SpriteStrip"
import { useFrame } from "../hooks/useFrame"
import { FRAME_IMAGES } from "../utils/frameImages"
import "../assets/scss/RoomFrame.scss"

type RoomFrameProps = {
  children: ReactNode
  scale: number
  framed: boolean
  still: boolean
}

const RoomFrame = ({ children, scale, framed, still }: RoomFrameProps) => {
  const frame = FRAME_IMAGES[useFrame()]
  const classes = ["room-frame", framed && "room-frame--framed", still && "room-frame--still"].filter(Boolean).join(" ")
  const image = frame.frames ? (
    <SpriteStrip src={frame.src} frames={frame.frames} duration={frame.duration} className="room-frame__image" aria-hidden="true" />
  ) : (
    <img src={frame.src} alt="" className="room-frame__image" />
  )

  return (
    <div className={classes} style={{ "--scale": scale } as CSSProperties}>
      {children}
      {framed && image}
    </div>
  )
}

export default RoomFrame
