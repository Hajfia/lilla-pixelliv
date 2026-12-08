import { useEffect } from "react"
import { useNeedsStore } from "../store/needsStore"
import { useRoomStore } from "../../room/store/roomStore"
import { selectIsAway, usePetStore } from "../store/petStore"


// ticking "clock" for needsbar lowering 
const TICK_MS = 1000

export const useNeedsDecay = () => {
    useEffect(() => {
        const id = setInterval(() => {
            const { activity } = usePetStore.getState()
            const sleeping = activity === "sleep"
            const outside = selectIsAway(usePetStore.getState())
            const dark = !useRoomStore.getState().lightsOn
            useNeedsStore.getState().tick(sleeping, dark, outside)
        }, TICK_MS)
        return () => clearInterval(id)
    }, [])
}