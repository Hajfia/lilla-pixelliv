import type { AnimationEvent, CSSProperties, TransitionEvent } from "react"
import chickEat from "../assets/images/chick-eat.png"
import chickIdle from "../assets/images/chick-idle.png"
import chickWalk from "../assets/images/chick-walk.png"
import chickFront from "../assets/images/chick-front.png"
import chickHeld from "../assets/images/chick-held.png"
import chickSleep from "../assets/images/chick-sleep.png"
import zzz from "../assets/images/zzz.png"
import { LANES, PET_FEET_Y, PET_SIZE, usePetStore } from "../store/petStore"
import type { PetActivity } from "../store/petStore"
import { usePetRoaming } from "../hooks/usePetRoaming"
import { usePetDrag } from "../hooks/usePetDrag"
import "../assets/scss/Pet.scss"
import { usePetKeyboard } from "../hooks/usePetKeyboard"
import usePetEating from "../hooks/usePetEating"
import chickSad from "../assets/images/chick-sad.png"
import chickDance from "../assets/images/chick-dance.png"
import { selectIsSad, useNeedsStore } from "../store/needsStore"
import { useRoomStore } from "../../room/store/roomStore"

type Sprite = {
  src: string
  frames: number
  duration: number
}

const IDLE_SPRITE: Sprite = { src: chickIdle, frames: 4, duration: 2400 }
const SAD_SPRITE: Sprite = { src: chickSad, frames: 4, duration: 2000 }
const WALK_SPRITE: Sprite = { src: chickWalk, frames: 4, duration: 800 }
const FRONT_SPRITE: Sprite = { src: chickFront, frames: 1, duration: 1000 }
const HELD_SPRITE: Sprite = { src: chickHeld, frames: 4, duration: 600 }
const SLEEP_SPRITE: Sprite = { src: chickSleep, frames: 2, duration: 1600 }
const ZZZ_SPRITE: Sprite = { src: zzz, frames: 4, duration: 2400 }
const EAT_SPRITE: Sprite = { src: chickEat, frames: 4, duration: 1000}
const DANCE_SPRITE: Sprite = { src: chickDance, frames: 14, duration: 2100 }

const SPRITES: Partial<Record<PetActivity, Sprite>> = {
  idle: IDLE_SPRITE,
  walk: WALK_SPRITE,
  hop: WALK_SPRITE,
  jump: WALK_SPRITE,
  held: HELD_SPRITE,
  fall: FRONT_SPRITE,
  land: FRONT_SPRITE,
  sleep: SLEEP_SPRITE,
  eat: EAT_SPRITE,
}

const FINISHED_BY: Partial<Record<PetActivity, string>> = {
  walk: "--pet-x",
  hop: "--pet-y",
  fall: "--pet-y",
}

const HELD_Z = 999

const Pet = () => {
  const lane = usePetStore((state) => state.lane)
  const x = usePetStore((state) => state.x)
  const heldY = usePetStore((state) => state.heldY)
  const facing = usePetStore((state) => state.facing)
  const activity = usePetStore((state) => state.activity)
  const isSad = useNeedsStore(selectIsSad)
  const partyOn = useRoomStore((state) => state.partyOn)
  const moveMs = usePetStore((state) => state.moveMs)
  const arrive = usePetStore((state) => state.arrive)
  const land = usePetStore((state) => state.land)
  const toggleSleep = usePetStore((state) => state.toggleSleep)

  usePetRoaming()
  const dragHandlers = usePetDrag()
  usePetKeyboard()
  usePetEating()
  if (activity === "out"  || activity === "comingHome") return null

  const isDancing = activity === "idle" && partyOn
  const sprite = isDancing ? DANCE_SPRITE : activity === "idle" && isSad ? SAD_SPRITE : SPRITES[activity] ?? IDLE_SPRITE
  const isHeld = activity === "held"
  const isAsleep = activity === "sleep"
  const feetY = isHeld ? heldY : LANES[lane]

  const style = {
    "--pet-x": x - PET_SIZE / 2,
    "--pet-y": feetY - PET_FEET_Y,
    "--width": PET_SIZE,
    "--z": isHeld ? HELD_Z : LANES[lane],
    "--move": `${moveMs}ms`,
  } as CSSProperties

  const spriteStyle = {
    "--frames": sprite.frames,
    "--duration": `${sprite.duration}ms`,
  } as CSSProperties

  const zzzStyle = {
    "--frames": ZZZ_SPRITE.frames,
    "--duration": `${ZZZ_SPRITE.duration}ms`,
  } as CSSProperties

  const handleTransitionEnd = (event: TransitionEvent<HTMLSpanElement>) => {
    if (event.target !== event.currentTarget) return
    if (event.propertyName !== FINISHED_BY[activity]) return
    if (activity === "fall") land()
    else arrive()
  }

  const handleAnimationEnd = (event: AnimationEvent<HTMLSpanElement>) => {
    if (event.animationName === "pet-land") arrive()
    if (event.animationName === "pet-jump") arrive()
  }

  return (
    <span
      className={`pet pet--${activity}`}
      style={style}
      role="img"
      aria-label="Kyckling"
      onTransitionEnd={handleTransitionEnd}
      onAnimationEnd={handleAnimationEnd}
      onClick={isAsleep ? toggleSleep : undefined}
      {...dragHandlers}
    >
      <span className={facing === "right" ? "pet__body pet__body--right" : "pet__body"}>
        <span className="sprite" style={spriteStyle}>
          <img src={sprite.src} alt="" className="sprite__strip" draggable={false} />
        </span>
      </span>
      {isAsleep && (
        <span className="sprite pet__zzz" style={zzzStyle}>
          <img src={ZZZ_SPRITE.src} alt="" className="sprite__strip" draggable={false} />
          </span>
      )}
    </span>
  )
}

export default Pet
