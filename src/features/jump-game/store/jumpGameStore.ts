import { create } from "zustand"
import { persist } from "zustand/middleware"

type JumpGameState = {
  highScore: number
  saveScore: (score: number) => void
  clearHighScore: () => void
}

export const useJumpGameStore = create<JumpGameState>()(
  persist(
    (set) => ({
      highScore: 0,
      saveScore: (score) => set((state) => ({ highScore: Math.max(state.highScore, score) })),
      clearHighScore: () => set({ highScore: 0 }),
    }),
    { name: "pixelliv-jump-game" },
  ),
)
