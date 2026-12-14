import type { CSSProperties, MouseEvent } from "react"
import clockFace from "../assets/images/clock-face.png"
import { useClockHands } from "../hooks/useClockHands"
import "../assets/scss/Clock.scss"

const SIZE = 35

const HANDS = {
  size: SIZE,
  center: 17,
  hourLength: 7,
  minuteLength: 11,
  thickness: 1,
  pinSize: 3,
}

type ClockProps = {
  x: number
  y: number
  onClick: (event: MouseEvent<HTMLButtonElement>) => void
}

const Clock = ({ x, y, onClick }: ClockProps) => {
  const { canvasRef, label } = useClockHands(HANDS)
  const style = { "--x": x, "--y": y, "--width": SIZE } as CSSProperties

  return (
    <button
      type="button"
      className="room-object room-object--button clock"
      style={style}
      onClick={onClick}
      aria-label={`${label}, förstora`}
    >
      <img src={clockFace} alt="" />
      <canvas ref={canvasRef} width={SIZE} height={SIZE} className="clock-hands" />
    </button>
  )
}

export default Clock
