import RoomObject from "../../room/components/RoomObject"
import basketBack from "../assets/images/basket-back.png"
import basketFront from "../assets/images/basket-front.png"
import { BASKET, LANES, PET_FEET_Y, PET_SIZE, usePetStore } from "../store/petStore"
import { usePetChoiceStore } from "../store/petChoiceStore"
import { PET_SPRITES } from "../utils/petSprites"
import "../assets/scss/Basket.scss"

const BASKET_WIDTH = 46
const BASKET_OFFSET_X = 2
const BASKET_OFFSET_Y = 34  

const Basket = () => {
    const sleeping = usePetStore((state) => state.activity === "sleep")
    const toggleSleep = usePetStore((state) => state.toggleSleep)
    const pet = PET_SPRITES[usePetChoiceStore((state) => state.petType)].definite

    const laneY = LANES[BASKET.lane]
    const x = BASKET.x - PET_SIZE / 2 + BASKET_OFFSET_X
    const y = laneY - PET_FEET_Y + BASKET_OFFSET_Y
  return (
    <>
        <RoomObject 
        src={basketBack}
        alt={sleeping ? `Sovkorg, väck ${pet}` : `Sovkorg, lägg ${pet} för sömn`}
        x={x}
        y={y}
        width={BASKET_WIDTH}
        depth={laneY -1}
        onClick={toggleSleep}
        pressed={sleeping}
        className="basket"
        />
        <RoomObject 
        src={basketFront}
        alt=""
        x={x}
        y={y}
        width={BASKET_WIDTH}
        depth={sleeping ? laneY +1 : laneY -1}
        className="basket-front"
        />
    </>
  )
}

export default Basket