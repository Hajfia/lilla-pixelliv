import { useEffect } from "react"
import { LANES, LANE_BOUNDS, usePetStore } from "../store/petStore"
import { useRoomStore } from "../../room/store/roomStore"
import { selectPetInGame, useUiStore } from "../../../shared/store/uiStore"

const HOP_CHANCE = 0.3
const MIN_WALK = 20

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min)

export const usePetRoaming = () => {
  const activity = usePetStore((state) => state.activity)
  const walkDirection = usePetStore((state) => state.walkDirection)
  const partyOn = useRoomStore((state) => state.partyOn)
  const inGame = useUiStore(selectPetInGame)

  useEffect(() => {
    if (activity !== "idle" || walkDirection || partyOn || inGame) return

    const timer = window.setTimeout(() => {
      const { lane, x, walkTo, hopTo } = usePetStore.getState()

      const neighbours = [lane - 1, lane + 1].filter(
        (next) => next >= 0 && next < LANES.length && x >= LANE_BOUNDS[next].min && x <= LANE_BOUNDS[next].max,
      )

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
