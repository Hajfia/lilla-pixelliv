import { coinFlip } from "../../../shared/utils/random"

export const GAME_WIDTH = 320
export const GAME_HEIGHT = 180
export const GROUND_Y = 150

export const PET_X = 104
export const PET_WIDTH = 18
const PET_HEIGHT = 30

export type RainbowSize = "small" | "big"

export const RAINBOW_SIZES: Record<RainbowSize, { width: number; height: number }> = {
  small: { width: 24, height: 15 },
  big: { width: 30, height: 18 },
}

const PET_GROUND_Y = GROUND_Y - PET_HEIGHT
const GRAVITY = 1400
const JUMP_SPEED = 380
const START_SPEED = 120
const SPEED_STEP = 15
const MAX_SPEED = 240
const POINTS_PER_STEP = 5
const RAINBOW_INSET = 4

export type Rainbow = {
  x: number
  size: RainbowSize
  passed: boolean
}

export type World = {
  time: number
  distance: number
  petY: number
  velocityY: number
  rainbows: Rainbow[]
  nextGap: number
  score: number
}

const speedFor = (score: number) =>
  Math.min(START_SPEED + Math.floor(score / POINTS_PER_STEP) * SPEED_STEP, MAX_SPEED)

const randomGap = (speed: number) => speed * (1 + Math.random() * 0.8)

const randomSize = (): RainbowSize => (coinFlip() ? "small" : "big")

const isPassed = (rainbow: Rainbow) => rainbow.x + RAINBOW_SIZES[rainbow.size].width < PET_X

export const petBottom = (world: World) => world.petY + PET_HEIGHT

export const isOnGround = (world: World) => world.petY === PET_GROUND_Y

export const createWorld = (): World => ({
  time: 0,
  distance: 0,
  petY: PET_GROUND_Y,
  velocityY: 0,
  rainbows: [],
  nextGap: 0,
  score: 0,
})

export const jumpWorld = (world: World): World =>
  isOnGround(world) ? { ...world, velocityY: -JUMP_SPEED } : world

export const stepWorld = (world: World, seconds: number): World => {
  const speed = speedFor(world.score)
  const velocityY = world.velocityY + GRAVITY * seconds
  const petY = Math.min(world.petY + velocityY * seconds, PET_GROUND_Y)

  const moved = world.rainbows
    .map((rainbow) => ({ ...rainbow, x: rainbow.x - speed * seconds }))
    .filter((rainbow) => rainbow.x + RAINBOW_SIZES[rainbow.size].width > 0)
  const cleared = moved.filter((rainbow) => !rainbow.passed && isPassed(rainbow)).length
  const rainbows = moved.map((rainbow) => ({ ...rainbow, passed: rainbow.passed || isPassed(rainbow) }))

  const last = rainbows.at(-1)
  const spawn = !last || GAME_WIDTH - last.x >= world.nextGap

  return {
    time: world.time + seconds,
    distance: world.distance + speed * seconds,
    petY,
    velocityY: petY === PET_GROUND_Y ? 0 : velocityY,
    rainbows: spawn ? [...rainbows, { x: GAME_WIDTH, size: randomSize(), passed: false }] : rainbows,
    nextGap: spawn ? randomGap(speed) : world.nextGap,
    score: world.score + cleared,
  }
}

export const hitsRainbow = (world: World) =>
  world.rainbows.some((rainbow) => {
    const { width, height } = RAINBOW_SIZES[rainbow.size]
    return (
      rainbow.x + RAINBOW_INSET < PET_X + PET_WIDTH &&
      rainbow.x + width - RAINBOW_INSET > PET_X &&
      petBottom(world) > GROUND_Y - height + RAINBOW_INSET
    )
  })
