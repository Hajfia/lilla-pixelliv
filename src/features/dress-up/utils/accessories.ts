import necklace from "../assets/images/accessories/necklace.png"
import hat from "../assets/images/accessories/hat.png"
import hibiscus from "../assets/images/accessories/hibiscus.png"
import bag from "../assets/images/accessories/bag.png"
import bagHeld from "../assets/images/accessories/bag-held.png"

export const ACCESSORY_NAMES = ["necklace", "bag", "hat", "hibiscus"] as const
export type AccessoryName = (typeof ACCESSORY_NAMES)[number]

type Placement = { src: string; x: number; y: number; width: number }

export type Accessory = {
  label: string
  shelf: Placement
  worn: Placement
  overHair: boolean
}

export const ACCESSORIES: Record<AccessoryName, Accessory> = {
  necklace: {
    label: "halsband med ett halvt hjärta",
    shelf: { src: necklace, x: 248, y: 83.5, width: 15 },
    worn: { src: necklace, x: 26.5, y: 44, width: 15 },
    overHair: false,
  },
  bag: {
    label: "rosa väska",
    shelf: { src: bag, x: 282, y: 86, width: 16 },
    worn: { src: bagHeld, x: 1.5, y: 89, width: 16 },
    overHair: false,
  },
  hat: {
    label: "svart pälsmössa",
    shelf: { src: hat, x: 251, y: 30, width: 54 },
    worn: { src: hat, x: 6, y: -11, width: 54 },
    overHair: true,
  },
  hibiscus: {
    label: "rosa hibiskusblomma",
    shelf: { src: hibiscus, x: 264, y: 89, width: 15 },
    worn: { src: hibiscus, x: 7.5, y: 18.5, width: 15 },
    overHair: true,
  },
}
