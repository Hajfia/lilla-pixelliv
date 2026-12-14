import type { AnimationEvent, CSSProperties, TransitionEvent } from "react"
import zzz from "../assets/images/zzz.png"
import { LANES, PET_FEET_Y, PET_SIZE, SOFA_SPOT, usePetStore } from "../store/petStore"
import type { PetActivity } from "../store/petStore"
import { usePetRoaming } from "../hooks/usePetRoaming"
import { usePetDrag } from "../hooks/usePetDrag"
import "../assets/scss/Pet.scss"
import { usePetKeyboard } from "../hooks/usePetKeyboard"
import usePetEating from "../hooks/usePetEating"
import { selectIsSad, useNeedsStore } from "../store/needsStore"
import { useRoomStore } from "../../room/store/roomStore"
import { usePetChoiceStore } from "../store/petChoiceStore"
import { PET_SPRITES } from "../utils/petSprites"
import { selectPetInGame, useUiStore } from "../../../shared/store/uiStore"
import type { PetSprites, Sprite } from "../utils/petSprites"

const ZZZ_SPRITE: Sprite = { src: zzz, frames: 4, duration: 2400 }

const SPRITE_FOR: Partial<Record<PetActivity, keyof Omit<PetSprites, "label">>> = {
  idle: "idle",
  walk: "walk",
  hop: "walk",
  jump: "walk",
  held: "held",
  fall: "front",
  land: "front",
  sleep: "sleep",
  eat: "eat",
  read: "read",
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
  const onSofa = usePetStore((state) => state.onSofa)
  const facing = usePetStore((state) => state.facing)
  const activity = usePetStore((state) => state.activity)
  const isSad = useNeedsStore(selectIsSad)
  const partyOn = useRoomStore((state) => state.partyOn)
  const moveMs = usePetStore((state) => state.moveMs)
  const arrive = usePetStore((state) => state.arrive)
  const land = usePetStore((state) => state.land)
  const toggleSleep = usePetStore((state) => state.toggleSleep)
  const toggleRead = usePetStore((state) => state.toggleRead)
  const inGame = useUiStore(selectPetInGame)
  const petSprites = PET_SPRITES[usePetChoiceStore((state) => state.petType)]

  usePetRoaming()
  const dragHandlers = usePetDrag()
  usePetKeyboard()
  usePetEating()
  if (activity === "out"  || activity === "comingHome") return null

  const isDancing = activity === "idle" && partyOn
  const sprite = isDancing ? petSprites.dance : activity === "idle" && isSad ? petSprites.sad : petSprites[SPRITE_FOR[activity] ?? "idle"]
  const isHeld = activity === "held"
  const isAsleep = activity === "sleep"
  const isReading = activity === "read"
  const feetY = isHeld ? heldY : onSofa ? SOFA_SPOT.y : LANES[lane]

  const style = {
    "--pet-x": x - PET_SIZE / 2,
    "--pet-y": feetY - PET_FEET_Y,
    "--width": PET_SIZE,
    "--z": isHeld ? HELD_Z : onSofa ? SOFA_SPOT.y : LANES[lane],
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
      className={`pet pet--${activity}${inGame ? " pet--in-game" : ""}`}
      style={style}
      role="img"
      aria-label={petSprites.label}
      onTransitionEnd={handleTransitionEnd}
      onAnimationEnd={handleAnimationEnd}
      onClick={isAsleep ? toggleSleep : isReading ? toggleRead : undefined}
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
