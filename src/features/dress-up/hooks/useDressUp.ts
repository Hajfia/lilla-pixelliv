import { useState } from "react"
import { SLOTS, SLOT_LABELS, WARDROBE, type Garment, type Slot } from "../utils/wardrobe"
import { ACCESSORIES, ACCESSORY_NAMES, type AccessoryName } from "../utils/accessories"
import { LIPSTICKS } from "../utils/lipsticks"
import { coinFlip, randomIndex } from "../../../shared/utils/random"

type Outfit = Record<Slot, number | null>

const BASE_OUTFIT: Outfit = { top: null, bottom: null, shoes: null }

const NO_ACCESSORIES: Record<AccessoryName, boolean> = { necklace: false, bag: false, hat: false, hibiscus: false }

const stepIndex = (index: number | null, step: number, length: number) => {
  const positions = length + 1
  const next = (((index ?? -1) + 1 + step) % positions + positions) % positions - 1
  return next === -1 ? null : next
}

const garmentAt = (slot: Slot, index: number | null): Garment | null =>
  index === null ? null : WARDROBE[slot][index]

const wearsDress = (outfit: Outfit) => garmentAt("top", outfit.top)?.dress === true

export const useDressUp = () => {
  const [outfit, setOutfit] = useState<Outfit>(BASE_OUTFIT)
  const [accessories, setAccessories] = useState(NO_ACCESSORIES)
  const [lipstickIndex, setLipstickIndex] = useState(0)
  const [announcement, setAnnouncement] = useState("")

  const changeSlot = (slot: Slot, index: number | null) => {
    const next = { ...outfit, [slot]: index }
    if (slot === "top" && wearsDress(next)) next.bottom = null
    if (slot === "bottom" && wearsDress(outfit)) next.top = null
    setOutfit(next)
    return next
  }

  const step = (slot: Slot, direction: 1 | -1) => {
    const next = changeSlot(slot, stepIndex(outfit[slot], direction, WARDROBE[slot].length))
    setAnnouncement(garmentAt(slot, next[slot])?.label ?? SLOT_LABELS[slot].nothing)
  }

  const wear = (slot: Slot, index: number) => {
    const isWorn = outfit[slot] === index
    changeSlot(slot, isWorn ? null : index)
    setAnnouncement(`${isWorn ? "Tog av" : "Tog på"} ${WARDROBE[slot][index].label}`)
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
    const nextAccessories = Object.fromEntries(ACCESSORY_NAMES.map((name) => [name, coinFlip()])) as Record<AccessoryName, boolean>
    setOutfit(nextOutfit)
    setAccessories(nextAccessories)
    const labels = [
      ...SLOTS.map((slot) => garmentAt(slot, nextOutfit[slot])?.label),
      ...ACCESSORY_NAMES.filter((name) => nextAccessories[name]).map((name) => ACCESSORIES[name].label),
    ].filter((label) => label !== undefined)
    setAnnouncement(`Ny outfit: ${labels.join(", ")}`)
  }

  const worn = Object.fromEntries(SLOTS.map((slot) => [slot, garmentAt(slot, outfit[slot])])) as Record<Slot, Garment | null>

  const lipstick = LIPSTICKS[lipstickIndex]

  return { outfit, worn, step, wear, accessories, toggleAccessory, lipstick, nextLipstick, randomize, clearAll, announcement }
}
