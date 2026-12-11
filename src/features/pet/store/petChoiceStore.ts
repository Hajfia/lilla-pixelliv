import { create } from "zustand"
import { persist } from "zustand/middleware"

export const PET_TYPES = ["chick", "cat"] as const
export type PetType = (typeof PET_TYPES)[number]

type PetChoiceState = {
  petType: PetType
  nextPet: () => void
  previousPet: () => void
}

const stepPet = (current: PetType, step: number) => {
  const index = PET_TYPES.indexOf(current)
  return PET_TYPES[(index + step + PET_TYPES.length) % PET_TYPES.length]
}

export const usePetChoiceStore = create<PetChoiceState>()(
  persist(
    (set) => ({
      petType: "chick",
      nextPet: () => set((state) => ({ petType: stepPet(state.petType, 1) })),
      previousPet: () => set((state) => ({ petType: stepPet(state.petType, -1) })),
    }),
    { name: "pixelliv-pet" },
  ),
)
