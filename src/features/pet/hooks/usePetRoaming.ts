import { useEffect } from "react"
import { LANE_BOUNDS, isOnLane, usePetStore } from "../store/petStore"
import { useRoomStore } from "../../room/store/roomStore"
import { selectPetInGame, useUiStore } from "../../../shared/store/uiStore"
import { randomBetween } from "../../../shared/utils/random"

const HOP_CHANCE = 0.3
const MIN_WALK = 20

export const usePetRoaming = () => {
  const activity = usePetStore((state) => state.activity)
  const walkDirection = usePetStore((state) => state.walkDirection)
  const partyOn = useRoomStore((state) => state.partyOn)
  const inGame = useUiStore(selectPetInGame)

  useEffect(() => {
    if (activity !== "idle" || walkDirection || partyOn || inGame) return

    const timer = window.setTimeout(() => {
      const { lane, x, walkTo, hopTo } = usePetStore.getState()

      const neighbours = [lane - 1, lane + 1].filter((next) => isOnLane(next, x))

      if (neighbours.length > 0 && Math.random() < HOP_CHANCE) {
        hopTo(neighbours[Math.floor(Math.random() * neighbours.length)])
        return
      }

      const { min, max } = LANE_BOUNDS[lane]
      let target = randomBetween(min, max)
      while (Math.abs(target - x) < MIN_WALK) {
        target = randomBetween(min, max)
      }
      walkTo(target)
    }, randomBetween(2000, 5000))

    return () => window.clearTimeout(timer)
  }, [activity, walkDirection, partyOn, inGame])
}
