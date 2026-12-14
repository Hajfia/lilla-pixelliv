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
            const pet = usePetStore.getState()
            const { lightsOn, partyOn } = useRoomStore.getState()
            useNeedsStore.getState().tick({
                sleeping: pet.activity === "sleep",
                dark: !lightsOn,
                outside: selectIsAway(pet),
                dancing: pet.activity === "idle" && partyOn,
                reading: pet.activity === "read",
            })
        }, TICK_MS)
        return () => clearInterval(id)
    }, [])
}