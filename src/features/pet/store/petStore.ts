import { create } from "zustand"

export const LANES = [272, 305, 338]
export const LANE_BOUNDS = [
  { min: 210, max: 580 },
  { min: 40, max: 600 },
  { min: 40, max: 600 },
]
export const PET_SIZE = 50
export const PET_FEET_Y = 47
export const WALK_SPEED = 30
export const HOP_DURATION = 450
export const FALL_TIME_FACTOR = 40
export const ROOM_WIDTH = 640
export const ROOM_HEIGHT = 360
export const BASKET = { lane: 2, x: 205 }

export type PetActivity = "idle" | "walk" | "hop" | "jump" | "held" | "fall" | "land" | "eat" | "hungry" | "sleep"
export type Facing = "left" | "right"
export type BowlLevel = "empty" | "half" | "full"

type PetState = {
  lane: number
  x: number
  heldY: number
  facing: Facing
  activity: PetActivity
  moveMs: number
  walkTo: (target: number) => void
  hopTo: (lane: number) => void
  jump: () => void
  arrive: () => void
  pickUp: () => void
  moveHeld: (x: number, feetY: number) => void
  drop: () => void
  land: () => void
  goingToBed: boolean
  toggleSleep: () => void
  bowl: BowlLevel
  setBowl: (bowl: BowlLevel) => void
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const clampToLane = (lane: number, x: number) => {
  const { min, max } = LANE_BOUNDS[lane]
  return Math.round(clamp(x, min, max))
}

export const findLandingLane = (x: number, feetY: number) => {
  const lane = LANES.findIndex(
    (laneY, index) => laneY >= feetY && x >= LANE_BOUNDS[index].min && x <= LANE_BOUNDS[index].max,
  )
  return lane === -1 ? LANES.length - 1 : lane
}

const walkStep = (state: PetState, target: number): Partial<PetState> => {
  const x = clampToLane(state.lane, target)
  if (x === state.x) return {}
  return {
    x,
    facing: x < state.x ? "left" : "right",
    activity: "walk",
    moveMs: (Math.abs(x - state.x) / WALK_SPEED) * 1000,
  }
}

const hopStep = (state: PetState, lane: number): Partial<PetState> => {
  if (lane === state.lane || lane < 0 || lane >= LANES.length) return {}
  return {
    lane,
    x: clampToLane(lane, state.x),
    activity: "hop",
    moveMs: HOP_DURATION,
  }
}

const stepToBasket = (state: PetState): Partial<PetState> => {
  if (state.lane !== BASKET.lane) return hopStep(state, state.lane + Math.sign(BASKET.lane - state.lane))
  if (state.x !== BASKET.x) return walkStep(state, BASKET.x)
  return { activity: "sleep", facing: "left", goingToBed: false, moveMs: 0 }
}

// actions 

export const usePetStore = create<PetState>()((set) => ({
  lane: 1,
  x: 300,
  heldY: 0,
  facing: "left",
  activity: "idle",
  moveMs: 0,
  goingToBed: false,
  bowl: "empty",

  walkTo: (target) => set((state) => walkStep(state, target)),

  hopTo: (lane) => set((state) => hopStep(state,lane)),

  jump: () => 
      set((state) => {
        if (state.activity !== "idle") return {}
        return {activity: "jump", moveMs: HOP_DURATION}
      }),

  arrive: () => set((state) => (state.goingToBed ? stepToBasket(state) : {activity: "idle", moveMs: 0 })),

  pickUp: () => set({ activity: "held", moveMs: 0, goingToBed: false }),

  moveHeld: (x, feetY) =>
    set({
      x: clamp(x, PET_SIZE / 2, ROOM_WIDTH - PET_SIZE / 2),
      heldY: clamp(feetY, PET_FEET_Y, ROOM_HEIGHT),
    }),

  // let go: find the lane below, then fall to it (or land right away if already there)
  drop: () =>
    set((state) => {
      const lane = findLandingLane(state.x, state.heldY)
      const x = clampToLane(lane, state.x)
      const distance = Math.abs(LANES[lane] - state.heldY)
      if (distance < 1) return { lane, x, activity: "land", moveMs: 0 }
      return {
        lane,
        x,
        activity: "fall",
        moveMs: Math.sqrt(distance) * FALL_TIME_FACTOR,
        // fall time grows with the square root of the distance, realistic gravity,
        // so long drops don't feel slow and floaty (ease-in in Pet.scss adds the speed-up)
      }
    }),

  land: () => set({ activity: "land", moveMs: 0 }),

  toggleSleep: () =>
    set((state) => {
      if (state.activity === "sleep") return { activity: "idle" }
      if (state.goingToBed) return { goingToBed: false }
      if (state.activity === "idle") return { goingToBed: true, ...stepToBasket(state) }
      return { goingToBed: true }
    }),

    setBowl: (bowl) => set({ bowl }),
}))
