import { useEffect } from "react"
import { useNeedsStore } from "../store/needsStore"
import { useRoomStore } from "../../room/store/roomStore"
import { selectIsAway, usePetStore } from "../store/petStore"
import { useUiStore } from "../../../shared/store/uiStore"


// ticking "clock" for needsbar lowering 
const TICK_MS = 1000

export const useNeedsDecay = () => {
    useEffect(() => {
        const id = setInterval(() => {
            if (useUiStore.getState().openItem) {
                useNeedsStore.getState().pause()
                return
            }
            const { activity } = usePetStore.getState()
            const sleeping = activity === "sleep"
            const outside = selectIsAway(usePetStore.getState())
            const { lightsOn, partyOn } = useRoomStore.getState()
            const dark = !lightsOn
            const dancing = activity === "idle" && partyOn
            const reading = activity === "read"
            useNeedsStore.getState().tick(sleeping, dark, outside, dancing, reading)
        }, TICK_MS)
        return () => clearInterval(id)
    }, [])
}