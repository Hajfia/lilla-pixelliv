import { create } from "zustand"

// for testing, lowering time 
const MINUTE = 1000

const DECAY_PER_MINUTE = {
    hunger: 10,
    walk: 7,
    sleep: 5,
}

type NeedsState = {
    hunger: number
    walk: number
    sleep: number
    updatedAt: number
    tick: () => void
}

export const useNeedsStore = create<NeedsState>()((set)=> ({
    hunger: 70,
    walk: 40,
    sleep: 90,
    updatedAt: Date.now(),
    tick: () => 
    set((state) => {
        const now = Date.now()
        const minutes = now - state.updatedAt / MINUTE
        return {
            hunger: Math.max(0, state.hunger - DECAY_PER_MINUTE.hunger * minutes),
            walk: Math.max(0, state.walk - DECAY_PER_MINUTE.walk * minutes),
            sleep: Math.max(0, state.sleep - DECAY_PER_MINUTE.sleep * minutes),
            updatedAt: now,
        }
    })
}))