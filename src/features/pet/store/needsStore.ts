import { create } from "zustand"
import { persist } from "zustand/middleware"

// for testing, lowering time 
const MINUTE = 60 * 1000

const DECAY_PER_MINUTE = {
    hunger: 10,
    walk: 7,
    sleep: 5,
}

const SLEEP_REFILL_PER_MINUTE = {
    light: 80,
    dark: 120,
}

const WALK_REFILL_PER_MINUTE = 120

const READ_REFILL_PER_MINUTE = 50

const DANCE_REFILL_PER_MINUTE = 60

const MAX_AWAY_MINUTES = 3

type NeedName = "hunger" | "walk" | "sleep"

type NeedsState = {
    hunger: number
    walk: number
    sleep: number
    updatedAt: number
    tick: (sleeping: boolean, dark: boolean, outside: boolean, dancing: boolean, reading: boolean) => void
    refill: (need: NeedName, amount: number) => void
    pause: () => void

}

export const useNeedsStore = create<NeedsState>()(
    // wrap store in persist
    persist(
        (set) => ({
            hunger: 70,
            walk: 40,
            sleep: 90,
            updatedAt: Date.now(),
            tick: (sleeping, dark, outside, dancing, reading) => 
            set((state) => {
                const now = Date.now()
                const minutes = Math.min(MAX_AWAY_MINUTES, (now - state.updatedAt) / MINUTE)
                const sleepRate = dark ? SLEEP_REFILL_PER_MINUTE.dark : SLEEP_REFILL_PER_MINUTE.light
                return {
                    hunger: Math.max(0, state.hunger - DECAY_PER_MINUTE.hunger * minutes),
                    walk: outside
                    ? Math.min(100, state.walk + WALK_REFILL_PER_MINUTE * minutes)
                    : dancing
                    ? Math.min(100, state.walk + DANCE_REFILL_PER_MINUTE * minutes)
                    : Math.max(0, state.walk - DECAY_PER_MINUTE.walk * minutes),
                    sleep: sleeping
                    ? Math.min(100, state.sleep + sleepRate * minutes )
                    : reading
                    ? Math.min(100, state.sleep + READ_REFILL_PER_MINUTE * minutes)
                    : Math.max(0, state.sleep - DECAY_PER_MINUTE.sleep * minutes),
                    updatedAt: now,
                }
            }),
            refill: (need, amount) =>
                set((state) => ({
                    [need]: Math.min(100, state[need] + amount),
                })),
            pause: () => set({ updatedAt: Date.now() }),
        }),
        // key in local storage for persist
        { name: "pixelliv-needs"},
    )
)

const SAD_BELOW = 20

export const selectIsSad = (state: NeedsState) =>
    state.hunger < SAD_BELOW || state.walk < SAD_BELOW || state.sleep < SAD_BELOW
