import { useRef } from "react"
import type { PointerEvent } from "react"
import { PET_FEET_Y, usePetStore } from "../store/petStore"
import type { PetActivity } from "../store/petStore"

// How far (screen px) the pointer must move before it counts as a lift, not a click
const LIFT_THRESHOLD = 4
// Only these activities can be interrupted by picking the pet up
const GRABBABLE: PetActivity[] = ["idle", "walk", "hop"]

// The "note" kept between pointer down, move and up
type Grab = {
  startX: number // where the press started (screen px)
  startY: number
  offsetX: number // where on the pet its grabbed (room px), so it doesn't jump
  offsetY: number
  lifted: boolean // false = just pressed, true = pet is in the air
}

// Screen ruler -> room ruler: subtract the room's corner, then divide by --scale
const toRoomPoint = (pet: HTMLElement, clientX: number, clientY: number) => {
  const room = pet.offsetParent // the .room div
  if (!room) return null
  const rect = room.getBoundingClientRect()
  const scale = Number(getComputedStyle(room).getPropertyValue("--scale")) || 1
  return { x: (clientX - rect.left) / scale, y: (clientY - rect.top) / scale }
}

export const usePetDrag = () => {
  // useRef: changing it does not re-render!
  const grab = useRef<Grab | null>(null)
  const pickUp = usePetStore((state) => state.pickUp)
  const moveHeld = usePetStore((state) => state.moveHeld)
  const drop = usePetStore((state) => state.drop)

  // pressed on the pet: write the note, but don't lift yet
  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (!GRABBABLE.includes(usePetStore.getState().activity)) return
    // Keep getting move/up events even if the pointer leaves the pet
    event.currentTarget.setPointerCapture(event.pointerId)
    grab.current = {
      startX: event.clientX,
      startY: event.clientY,
      offsetX: 0,
      offsetY: 0,
      lifted: false,
    }
  }

  // pointer moves: lift once past the threshold, then follow the pointer
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const current = grab.current
    if (!current) return // not pressed on the pet, return

    const pointer = toRoomPoint(event.currentTarget, event.clientX, event.clientY)
    if (!pointer) return

    if (!current.lifted) {
      // distance moved since the press (screen px)
      const moved = Math.hypot(event.clientX - current.startX, event.clientY - current.startY)
      if (moved < LIFT_THRESHOLD) return

      // the pets top-centre, translated to room px
      const rect = event.currentTarget.getBoundingClientRect()
      const pet = toRoomPoint(event.currentTarget, rect.left + rect.width / 2, rect.top)
      if (!pet) return

      // Distance from the pet's centre/feet to the grab point
      current.offsetX = pointer.x - pet.x
      current.offsetY = pointer.y - (pet.y + PET_FEET_Y)
      current.lifted = true
      pickUp()
    }

    // Pointer minus offset = where the pet's centre and feet should be
    moveHeld(pointer.x - current.offsetX, pointer.y - current.offsetY)
  }

  // 3. Released: drop only if it was lifted (a plain click does nothing)
  const onPointerUp = () => {
    if (grab.current?.lifted) drop()
    grab.current = null
  }

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onLostPointerCapture: onPointerUp, // capture gone without click up, treat as release"
    onPointerCancel: onPointerUp,// e.g. the browser takes over the touch: treat as release
  }
}
