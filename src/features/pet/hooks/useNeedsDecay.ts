import { useEffect } from "react"
import { useNeedsStore } from "../store/needsStore"

const TICK_MS = 1000

export const useNeedsDecay = () => {
    useEffect(() => {
        const id = setInterval(() => useNeedsStore.getState().tick(), TICK_MS)
        return () => clearInterval(id)
    }, [])
}