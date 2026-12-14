import { useFeedFish } from "../hooks/useFeedFish"
import type { Phase } from "../../../shared/hooks/useSteps"
import RoomObject from "./RoomObject"
import fishFood from "../assets/images/fish-food.png"
import fishFoodTilt from "../assets/images/fish-food-tilt.png"
import fishFoodPour from "../assets/images/fish-food-pour.png"
import fishFoodStream from "../assets/images/fish-food-stream.png"
import "../assets/scss/FishFood.scss"

type CanPose = {
  src: string
  x: number
  y: number
  width: number
}

const CAN_POSES: Record<Phase, CanPose> = {
  rest: { src: fishFood, x: 318, y: 188, width: 10 },
  lift: { src: fishFood, x: 298, y: 182, width: 10 },
  tilt: { src: fishFoodTilt, x: 295, y: 181, width: 16 },
  pour: { src: fishFoodPour, x: 295, y: 186, width: 16 },
  lower: { src: fishFood, x: 318, y: 188, width: 10 },
}

const STREAM = { x: 296, y: 199, width: 7 }

const FishFood = () => {
  const { phase, startFeeding } = useFeedFish()
  const can = CAN_POSES[phase]

  return (
    <>
      {phase === "pour" && (
        <RoomObject
          src={fishFoodStream}
          alt="Fiskmat som faller ner i skålen"
          x={STREAM.x}
          y={STREAM.y}
          width={STREAM.width}
          frames={6}
          duration={500}
          className="fish-food-stream"
        />
      )}
      <RoomObject
        src={can.src}
        alt="Burk med fiskmat, mata fiskarna"
        x={can.x}
        y={can.y}
        width={can.width}
        onClick={startFeeding}
        className={`fish-food fish-food--${phase}`}
      />
    </>
  )
}

export default FishFood
