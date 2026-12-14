import { create } from "zustand"
import { persist } from "zustand/middleware"
import { MINUTE } from "../../../shared/utils/time.ts"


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

export type NeedName = "hunger" | "walk" | "sleep"

const NEED_NAMES: NeedName[] = ["hunger", "walk", "sleep"]

type TickState = {
    sleeping: boolean
    dark: boolean
    outside: boolean
    dancing: boolean
    reading: boolean
}

const clampNeed = (value: number) => Math.min(100, Math.max(0, value))

type NeedsState = {
    hunger: number
    walk: number
    sleep: number
    updatedAt: number
    tick: (now: TickState) => void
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
            tick: ({ sleeping, dark, outside, dancing, reading }) =>
            set((state) => {
                const now = Date.now()
                const minutes = Math.min(MAX_AWAY_MINUTES, (now - state.updatedAt) / MINUTE)
                const sleepRate = dark ? SLEEP_REFILL_PER_MINUTE.dark : SLEEP_REFILL_PER_MINUTE.light
                const walkRate = outside ? WALK_REFILL_PER_MINUTE : dancing ? DANCE_REFILL_PER_MINUTE : -DECAY_PER_MINUTE.walk
                const restRate = sleeping ? sleepRate : reading ? READ_REFILL_PER_MINUTE : -DECAY_PER_MINUTE.sleep
                return {
                    hunger: clampNeed(state.hunger - DECAY_PER_MINUTE.hunger * minutes),
                    walk: clampNeed(state.walk + walkRate * minutes),
                    sleep: clampNeed(state.sleep + restRate * minutes),
                    updatedAt: now,
                }
            }),
            refill: (need, amount) =>
                set((state) => ({
                    [need]: clampNeed(state[need] + amount),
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

export const selectLowestNeed = (state: NeedsState) =>
    NEED_NAMES.reduce((lowest, name) => (state[name] < state[lowest] ? name : lowest))
