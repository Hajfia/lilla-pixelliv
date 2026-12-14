import { create } from "zustand"
import { persist } from "zustand/middleware"
import { prefersReducedMotion } from "../utils/motion"

type SettingsState = {
  motionOn: boolean
  toggleMotion: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      motionOn: !prefersReducedMotion(),
      toggleMotion: () => set((state) => ({ motionOn: !state.motionOn })),
    }),
    { name: "pixelliv-settings" },
  ),
)
