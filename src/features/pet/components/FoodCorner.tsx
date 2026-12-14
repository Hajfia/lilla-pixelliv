import { usePour } from "../hooks/usePour"
import type { Phase } from "../../../shared/hooks/useSteps"
import seedBag from "../assets/images/seed-bag.png"
import seedBagOpen from "../assets/images/seed-bag-open.png"
import seedBagTilt from "../assets/images/seed-bag-tilt.png"
import seedBagPour from "../assets/images/seed-bag-pour.png"
import rainbowStream from "../assets/images/rainbow-stream.png"
import bowlEmpty from "../assets/images/bowl-empty.png"
import bowlHalf from "../assets/images/bowl-half.png"
import bowlFull from "../assets/images/bowl-full.png"
import { LANES, usePetStore, type BowlLevel } from "../store/petStore"
import RoomObject from "../../room/components/RoomObject"
import { usePetChoiceStore } from "../store/petChoiceStore"
import { PET_SPRITES } from "../utils/petSprites"
import "../assets/scss/FoodCorner.scss"


type BagPose = {
    src: string
    x: number
    y: number
    width: number
}

const BAG_POSES: Record<Phase, BagPose> = {
    rest: { src: seedBag, x: 552, y: 160, width: 15 },
    lift: { src: seedBagOpen, x: 524, y: 208, width: 15 },
    tilt: { src: seedBagTilt, x: 519, y: 206, width: 26 },
    pour: { src: seedBagPour, x: 522, y: 211, width: 20 },
    lower: { src: seedBagOpen, x: 552, y: 161, width: 15 },
}

const BOWL_IMAGES: Record<BowlLevel, string> = {
    empty: bowlEmpty,
    half: bowlHalf,
    full: bowlFull,
}

const BOWL_ALT: Record<BowlLevel, string> = {
    empty: "Tom matskål",
    half: "Halvfull matskål",
    full: "Full matskål med magisk mat",
}

const BOWL = { x: 547, y: 258, width: 26 }
const RAINBOW = { x: 540, y: 214, width: 26 }
const FOOD_DEPTH = LANES[0] - 1

const FoodCorner = () => {
    const bowl = usePetStore((state) => state.bowl)
    const goEat = usePetStore((state) => state.goEat)
    const pet = PET_SPRITES[usePetChoiceStore((state) => state.petType)].definite
    const { phase, start } = usePour()
    const bag = BAG_POSES[phase]

return (
    <>
    <RoomObject
        src={bag.src}
        alt="Fröpåse med ett hjärta, ge mat"
        x={bag.x}
        y={bag.y}
        width={bag.width}
        depth={FOOD_DEPTH +1}
        onClick={start}
        disabled={bowl === "full"}
        className={`seed-bag seed-bag--${phase}`} 
    />
{phase === "pour" && (
    <RoomObject 
        src={rainbowStream}
        alt="Regnbåge av frön som rinner ner i skålen"
        x={RAINBOW.x}
        y={RAINBOW.y}
        width={RAINBOW.width}
        frames={4}
        duration={400}
        depth={FOOD_DEPTH +1}
        className="rainbow-stream"
    />
)}

    <RoomObject 
        src={BOWL_IMAGES[bowl]}
        alt={bowl === "empty" ? BOWL_ALT.empty : `${BOWL_ALT[bowl]}, låt ${pet} äta`}
        x={BOWL.x}
        y={BOWL.y}
        width={BOWL.width}
        depth={FOOD_DEPTH}
        onClick={goEat}
        disabled={bowl === "empty"}
    />
    </>
)
}

export default FoodCorner
