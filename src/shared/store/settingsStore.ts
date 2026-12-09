import { create } from "zustand"
import { persist } from "zustand/middleware"

type SettingsState = {
  motionOn: boolean
  toggleMotion: () => void
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      motionOn: !prefersReducedMotion(),
      toggleMotion: () => set((state) => ({ motionOn: !state.motionOn })),
    }),
    { name: "pixelliv-settings" },
  ),
)
