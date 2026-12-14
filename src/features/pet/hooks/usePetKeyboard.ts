import { useEffect } from "react"
import { useUiStore } from "../../../shared/store/uiStore"
import { isOnLane, usePetStore } from "../store/petStore"

const DIRECTIONS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 }

export const usePetKeyboard = () => {
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
            if (useUiStore.getState().openItem) return

            const { activity, lane, x, hopTo, jump, setWalkDirection } = usePetStore.getState()
            const direction = DIRECTIONS[event.key]

            if (direction) {
                event.preventDefault()
                if (!event.repeat) setWalkDirection(direction)
                return
            }

            if (activity !== "idle") return

            switch (event.key) {
                case "ArrowUp":
                    if (isOnLane(lane - 1, x)) hopTo(lane - 1)
                    else jump()
                    break
                case "ArrowDown":
                    if (isOnLane(lane + 1, x)) hopTo(lane + 1)
                    else jump()
                    break
                default:
                    return
            }
            event.preventDefault()
        }

        const onKeyUp = (event: KeyboardEvent) => {
            const { walkDirection, setWalkDirection } = usePetStore.getState()
            if (DIRECTIONS[event.key] === walkDirection) setWalkDirection(0)
        }

        const stop = () => usePetStore.getState().setWalkDirection(0)

        window.addEventListener("keydown", onKeyDown)
        window.addEventListener("keyup", onKeyUp)
        window.addEventListener("blur", stop)
        return () => {
            window.removeEventListener("keydown", onKeyDown)
            window.removeEventListener("keyup", onKeyUp)
            window.removeEventListener("blur", stop)
        }
    }, [])
}
