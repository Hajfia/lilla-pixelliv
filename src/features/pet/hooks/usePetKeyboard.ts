import { useEffect } from "react"
import { LANE_BOUNDS, LANES, usePetStore } from "../store/petStore"

const STEP = 15

const canHopTo = (lane: number, x:number) =>
    lane >= 0 && lane < LANES.length && x >= LANE_BOUNDS[lane].min && x <= LANE_BOUNDS[lane].max

export const usePetKeyboard = () => {
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return

            const {activity, lane, x, walkTo, hopTo, jump } = usePetStore.getState()
            if (activity !== "idle") return

            switch (event.key) {
                case "ArrowLeft": 
                walkTo(x - STEP)
                break
                case "ArrowRight": 
                walkTo(x + STEP)
                break
                case "ArrowUp": 
                if (canHopTo(lane -1, x)) hopTo(lane -1)
                    else jump()
                break
                case "ArrowDown":
                if (canHopTo(lane +1, x)) hopTo(lane +1)
                    else jump()
                break
                default: return
            }
            event.preventDefault()
        }
        window.addEventListener("keydown", onKeyDown)
        return () => window.removeEventListener("keydown", onKeyDown)
    }, [])
}