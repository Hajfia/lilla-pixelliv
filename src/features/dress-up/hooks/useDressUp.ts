import { useState } from "react"
import { SLOTS, SLOT_LABELS, WARDROBE, type Garment, type Slot } from "../utils/wardrobe"
import { ACCESSORIES, ACCESSORY_NAMES, type AccessoryName } from "../utils/accessories"
import { LIPSTICKS } from "../utils/lipsticks"

export type Outfit = Record<Slot, number | null>

const BASE_OUTFIT: Outfit = { top: null, bottom: null, shoes: null }

const NO_ACCESSORIES: Record<AccessoryName, boolean> = { necklace: false, bag: false, hat: false, hibiscus: false }

const stepIndex = (index: number | null, step: number, length: number) => {
  const positions = length + 1
  const next = (((index ?? -1) + 1 + step) % positions + positions) % positions - 1
  return next === -1 ? null : next
}

const garmentAt = (slot: Slot, index: number | null): Garment | null =>
  index === null ? null : WARDROBE[slot][index]

const randomIndex = (length: number) => Math.floor(Math.random() * length)

const coinFlip = () => Math.random() < 0.5

const wearsDress = (outfit: Outfit) => garmentAt("top", outfit.top)?.dress === true

export const useDressUp = () => {
  const [outfit, setOutfit] = useState<Outfit>(BASE_OUTFIT)
  const [accessories, setAccessories] = useState(NO_ACCESSORIES)
  const [lipstickIndex, setLipstickIndex] = useState(0)
  const [announcement, setAnnouncement] = useState("")

  const step = (slot: Slot, direction: 1 | -1) => {
    const next = { ...outfit, [slot]: stepIndex(outfit[slot], direction, WARDROBE[slot].length) }
    if (slot === "top" && wearsDress(next)) next.bottom = null
    if (slot === "bottom" && wearsDress(outfit)) next.top = null
    setOutfit(next)
    setAnnouncement(garmentAt(slot, next[slot])?.label ?? SLOT_LABELS[slot].nothing)
  }

  const toggleAccessory = (name: AccessoryName) => {
    const isOn = !accessories[name]
    setAccessories({ ...accessories, [name]: isOn })
    setAnnouncement(`${isOn ? "Tog på" : "Tog av"} ${ACCESSORIES[name].label}`)
  }

  const nextLipstick = () => {
    const next = (lipstickIndex + 1) % LIPSTICKS.length
    setLipstickIndex(next)
    setAnnouncement(LIPSTICKS[next].label)
  }

  const clearAll = () => {
    setOutfit(BASE_OUTFIT)
    setAccessories(NO_ACCESSORIES)
    setLipstickIndex(0)
    setAnnouncement("Allt är avtaget, börja om")
  }

  const randomize = () => {
    const top = randomIndex(WARDROBE.top.length)
    const bottom = WARDROBE.top[top].dress ? null : randomIndex(WARDROBE.bottom.length)
    const nextOutfit: Outfit = { top, bottom, shoes: randomIndex(WARDROBE.shoes.length) }
    const nextAccessories = { necklace: coinFlip(), bag: coinFlip(), hat: coinFlip(), hibiscus: coinFlip() }
    setOutfit(nextOutfit)
    setAccessories(nextAccessories)
    const labels = [
      ...SLOTS.map((slot) => garmentAt(slot, nextOutfit[slot])?.label),
      ...ACCESSORY_NAMES.filter((name) => nextAccessories[name]).map((name) => ACCESSORIES[name].label),
    ].filter((label) => label !== undefined)
    setAnnouncement(`Ny outfit: ${labels.join(", ")}`)
  }

  const worn: Record<Slot, Garment | null> = {
    top: garmentAt("top", outfit.top),
    bottom: garmentAt("bottom", outfit.bottom),
    shoes: garmentAt("shoes", outfit.shoes),
  }

  const lipstick = LIPSTICKS[lipstickIndex]

  return { worn, step, accessories, toggleAccessory, lipstick, nextLipstick, randomize, clearAll, announcement }
}
