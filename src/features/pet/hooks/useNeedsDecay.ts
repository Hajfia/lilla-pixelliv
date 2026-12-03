import { useEffect } from "react"
import { useNeedsStore } from "../store/needsStore"
import { useRoomStore } from "../../room/store/roomStore"
import { usePetStore } from "../store/petStore"


// ticking "clock" for needsbar lowering 
const TICK_MS = 1000

export const useNeedsDecay = () => {
    useEffect(() => {
        const id = setInterval(() => {
            const sleeping = usePetStore.getState().activity === "sleep"
            const dark = !useRoomStore.getState().lightsOn
            useNeedsStore.getState().tick(sleeping, dark)
        }, TICK_MS)
        return () => clearInterval(id)
    }, [])
}