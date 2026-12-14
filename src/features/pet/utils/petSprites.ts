import chickIdle from "../assets/images/chick-idle.png"
import chickSad from "../assets/images/chick-sad.png"
import chickWalk from "../assets/images/chick-walk.png"
import chickFront from "../assets/images/chick-front.png"
import chickHeld from "../assets/images/chick-held.png"
import chickSleep from "../assets/images/chick-sleep.png"
import chickEat from "../assets/images/chick-eat.png"
import chickDance from "../assets/images/chick-dance.png"
import chickRead from "../assets/images/chick-read.png"
import catIdle from "../assets/images/cat-idle.png"
import catSad from "../assets/images/cat-sad.png"
import catWalk from "../assets/images/cat-walk.png"
import catFront from "../assets/images/cat-front.png"
import catHeld from "../assets/images/cat-held.png"
import catSleep from "../assets/images/cat-sleep.png"
import catEat from "../assets/images/cat-eat.png"
import catDance from "../assets/images/cat-dance.png"
import catRead from "../assets/images/cat-read.png"
import type { PetType } from "../store/petChoiceStore"

export type Sprite = {
  src: string
  frames: number
  duration: number
}

export type PetSprites = {
  label: string
  definite: string
  idle: Sprite
  sad: Sprite
  walk: Sprite
  front: Sprite
  held: Sprite
  sleep: Sprite
  eat: Sprite
  dance: Sprite
  read: Sprite
}

export const PET_SPRITES: Record<PetType, PetSprites> = {
  chick: {
    label: "Kyckling",
    definite: "kycklingen",
    idle: { src: chickIdle, frames: 4, duration: 2400 },
    sad: { src: chickSad, frames: 4, duration: 2000 },
    walk: { src: chickWalk, frames: 4, duration: 800 },
    front: { src: chickFront, frames: 1, duration: 1000 },
    held: { src: chickHeld, frames: 4, duration: 600 },
    sleep: { src: chickSleep, frames: 2, duration: 1600 },
    eat: { src: chickEat, frames: 4, duration: 1000 },
    dance: { src: chickDance, frames: 14, duration: 2100 },
    read: { src: chickRead, frames: 6, duration: 3000 },
  },
  cat: {
    label: "Katt",
    definite: "katten",
    idle: { src: catIdle, frames: 4, duration: 1800 },
    sad: { src: catSad, frames: 4, duration: 2100 },
    walk: { src: catWalk, frames: 4, duration: 800 },
    front: { src: catFront, frames: 1, duration: 1000 },
    held: { src: catHeld, frames: 4, duration: 720 },
    sleep: { src: catSleep, frames: 2, duration: 1600 },
    eat: { src: catEat, frames: 4, duration: 1000 },
    dance: { src: catDance, frames: 14, duration: 2100 },
    read: { src: catRead, frames: 6, duration: 3000 },
  },
}
