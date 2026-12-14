import clockFaceBig from "../assets/images/clock-face-big.png"
import { useClockHands } from "../hooks/useClockHands"
import "../assets/scss/Clock.scss"
import "../assets/scss/BigClock.scss"

const SIZE = 97

const HANDS = {
  size: SIZE,
  center: 48,
  hourLength: 20,
  minuteLength: 31,
  thickness: 2,
  pinSize: 5,
}

const BigClock = () => {
  const { canvasRef, label } = useClockHands(HANDS)

  return (
    <div className="big-clock" role="img" aria-label={label}>
      <img src={clockFaceBig} alt="" />
      <canvas ref={canvasRef} width={SIZE} height={SIZE} className="clock-hands" />
    </div>
  )
}

export default BigClock
