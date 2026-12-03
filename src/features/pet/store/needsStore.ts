import { create } from "zustand"

type NeedsState = {
    hunger: number
    walk: number
    sleep: number
}

export const useNeedsStore = create<NeedsState>()(()=> ({
    hunger: 10,
    walk: 40,
    sleep: 90,
}))