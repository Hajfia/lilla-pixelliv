import type { PetActivity } from "../store/petStore.ts"
import type { NeedName } from "../store/needsStore.ts"

const ACTIVITY_TEXT: Partial<Record<PetActivity, string>> = {
  sleep: "sover",
  eat: "äter",
  read: "läser en bok",
  out: "är ute på promenad",
  comingHome: "är på väg hem",
}

const NEED_TEXT: Record<NeedName, string> = {
  hunger: "mat",
  walk: "en promenad",
  sleep: "sova",
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const describeActivity = (previous: PetActivity, next: PetActivity, pet: string) => {
  const text = ACTIVITY_TEXT[next]
  if (text) return `${capitalize(pet)} ${text}`
  if (previous === "sleep") return `${capitalize(pet)} vaknade`
  if (previous === "comingHome") return `${capitalize(pet)} är hemma igen`
  return null
}

export const describeSadness = (need: NeedName, pet: string) =>
  `${capitalize(pet)} är ledsen och behöver ${NEED_TEXT[need]}`
