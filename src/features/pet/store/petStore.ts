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
export const EAT_SPOT = { lane: 0, x: 534}
export const DOOR_SPOT = { lane: 0, x: 618 }
export const SOFA_STEP = { lane: 1, x: 168 }
export const SOFA_SPOT = { x: 140, y: 248 }
export const WALK_STEP = 15

export type PetActivity = "idle" | "walk" | "hop" | "jump" | "held" | "fall" | "land" | "eat" | "hungry" | "sleep" | "out" | "comingHome" | "read"
export type Facing = "left" | "right"
export type BowlLevel = "empty" | "half" | "full"
export type Destination = "basket" | "bowl" | "door" | "sofa"

type PetState = {
  lane: number
  x: number
  heldY: number
  onSofa: boolean
  facing: Facing
  activity: PetActivity
  moveMs: number
  walkFrom: number
  walkStartedAt: number
  walkDirection: number
  setWalkDirection: (direction: number) => void
  walkTo: (target: number) => void
  hopTo: (lane: number) => void
  jump: () => void
  arrive: () => void
  arriveHome: () => void
  pickUp: () => void
  moveHeld: (x: number, feetY: number) => void
  drop: () => void
  land: () => void
  destination: Destination | null
  goEat: () => void
  takeBite: () => void
  toggleSleep: () => void
  toggleWalk: () => void
  toggleRead: () => void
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

const walkStep = (state: PetState, target: number, clamped = true ): Partial<PetState> => {
  const x = clamped ? clampToLane(state.lane, target) : Math.round(target)
  if (x === state.x) return {}
  return {
    x,
    facing: x < state.x ? "left" : "right",
    activity: "walk",
    moveMs: (Math.abs(x - state.x) / WALK_SPEED) * 1000,
    walkFrom: state.x,
    walkStartedAt: performance.now(),
  }
}

const currentX = (state: PetState) => {
  if (state.activity !== "walk") return state.x
  const progress = Math.min(1, (performance.now() - state.walkStartedAt) / state.moveMs)
  return Math.round(state.walkFrom + (state.x - state.walkFrom) * progress)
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

const SPOTS: Record<Destination, { lane: number; x: number }> = {
  basket: BASKET,
  bowl: EAT_SPOT,
  door: DOOR_SPOT,
  sofa: SOFA_STEP,
}

const ARRIVAL: Record<Exclude<Destination, "sofa">, Partial<PetState>> = {
  basket: { activity: "sleep", facing: "left" },
  bowl: { activity: "eat", facing: "right" },
  door: { activity: "out", facing: "right" },
}

const hopOntoSofa: Partial<PetState> = {
  onSofa: true,
  x: SOFA_SPOT.x,
  facing: "left",
  activity: "hop",
  moveMs: HOP_DURATION,
}

const hopOffSofa: Partial<PetState> = {
  onSofa: false,
  lane: SOFA_STEP.lane,
  x: SOFA_STEP.x,
  facing: "right",
  activity: "hop",
  moveMs: HOP_DURATION,
}

const stepToward = (state: PetState, destination: Destination): Partial<PetState> => {
  if (destination === "sofa" && state.onSofa) return { activity: "read", destination: null, moveMs: 0 }
  const spot = SPOTS[destination]
  if (state.lane !== spot.lane) return hopStep(state, state.lane + Math.sign(spot.lane - state.lane))
  if (state.x !== spot.x) return walkStep(state, spot.x, false)
  if (destination === "sofa") return hopOntoSofa
  return { ...ARRIVAL[destination], destination: null, moveMs: 0 }
}

const nextMove = (state: PetState): Partial<PetState> => {
  if (state.onSofa && state.destination !== "sofa") return hopOffSofa
  if (state.destination) return stepToward(state, state.destination)
  if (state.walkDirection) {
    const step = walkStep(state, state.x + state.walkDirection * WALK_STEP)
    if (step.activity) return step
  }
  return { activity: "idle", moveMs: 0 }
}

// actions 

export const usePetStore = create<PetState>()((set) => ({
  lane: 1,
  x: 300,
  heldY: 0,
  onSofa: false,
  facing: "left",
  activity: "idle",
  moveMs: 0,
  destination: null,
  bowl: "empty",
  walkFrom: 300,
  walkStartedAt: 0,
  walkDirection: 0,

  setWalkDirection: (walkDirection) =>
    set((state) => {
      if (!walkDirection || (state.activity !== "idle" && state.activity !== "walk")) return { walkDirection }
      const here = { ...state, x: currentX(state) }
      return {
        walkDirection,
        destination: null,
        x: here.x,
        activity: "idle",
        moveMs: 0,
        ...walkStep(here, here.x + walkDirection * WALK_STEP),
      }
    }),

  walkTo: (target) => set((state) => walkStep(state, target)),

  hopTo: (lane) => set((state) => hopStep(state,lane)),

  jump: () => 
      set((state) => {
        if (state.activity !== "idle") return {}
        return {activity: "jump", moveMs: HOP_DURATION}
      }),

  arrive: () => set(nextMove),

  pickUp: () => set({ activity: "held", moveMs: 0, destination: null, onSofa: false }),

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
      if (state.activity === "read") return { ...hopOffSofa, destination: "basket" }
      if (state.destination) return { destination: null }
      if (state.activity === "idle") return { destination: "basket", ...stepToward(state, "basket") }
      return { destination: "basket" }
    }),

    toggleWalk: () =>
    set((state) => {
      if (state.activity === "out") return { activity: "comingHome" }
      if (state.activity === "comingHome") return {}
      if (state.destination === "door") return { destination: null }
      if (state.activity === "read") return { ...hopOffSofa, destination: "door" }
      if (state.activity === "idle" || state.activity === "sleep") return { 
        destination: "door", ...stepToward(state, "door") }
      return { destination: "door" }
    }),

  toggleRead: () =>
    set((state) => {
      if (state.activity === "read") return hopOffSofa
      if (state.activity === "out" || state.activity === "comingHome") return {}
      if (state.destination === "sofa") return { destination: null }
      if (state.activity === "idle" || state.activity === "sleep") return { destination: "sofa", ...stepToward(state, "sofa") }
      return { destination: "sofa" }
    }),

    arriveHome: () =>
    set((state) => (state.activity === "comingHome" ? { activity: "idle", moveMs: 0 } : {})),

    setBowl: (bowl) => set({ bowl }),

    goEat: () =>
    set((state) => {
      if (state.bowl === "empty" || state.activity === "eat" || state.activity === "sleep" || state.destination === "basket") return {}
      if (state.activity === "read") return { ...hopOffSofa, destination: "bowl" }
      if (state.activity === "idle") return { destination: "bowl", ...stepToward(state, "bowl") }
      return { destination: "bowl" }
    }),

  takeBite: () =>
    set((state) => {
      if (state.bowl === "full") return { bowl: "half" }
      return { bowl: "empty", ...nextMove(state) }
    }),
}))

export const selectIsAway = (state: PetState) => state.activity === "out" || state.activity === "comingHome"
