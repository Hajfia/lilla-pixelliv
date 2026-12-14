import { useState } from "react"
import { WARDROBE, type Garment, type Slot } from "../utils/wardrobe"

export type Outfit = Record<Slot, number | null>

const NAKED: Outfit = { top: null, bottom: null, shoes: null }

const stepIndex = (index: number | null, step: number, length: number) => {
  const positions = length + 1
  const next = (((index ?? -1) + 1 + step) % positions + positions) % positions - 1
  return next === -1 ? null : next
}

const garmentAt = (slot: Slot, index: number | null): Garment | null =>
  index === null ? null : WARDROBE[slot][index]

const wearsDress = (outfit: Outfit) => garmentAt("top", outfit.top)?.dress === true

export const useDressUp = () => {
  const [outfit, setOutfit] = useState<Outfit>(NAKED)

  const step = (slot: Slot, direction: 1 | -1) =>
    setOutfit((current) => {
      const next = { ...current, [slot]: stepIndex(current[slot], direction, WARDROBE[slot].length) }
      if (slot === "top" && wearsDress(next)) next.bottom = null
      if (slot === "bottom" && wearsDress(current)) next.top = null
      return next
    })

  const worn: Record<Slot, Garment | null> = {
    top: garmentAt("top", outfit.top),
    bottom: garmentAt("bottom", outfit.bottom),
    shoes: garmentAt("shoes", outfit.shoes),
  }

  return { worn, step }
}
