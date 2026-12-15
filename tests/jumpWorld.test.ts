import assert from "node:assert/strict"
import { test } from "node:test"
import {
  createWorld,
  GROUND_Y,
  hitsRainbow,
  isOnGround,
  jumpWorld,
  PET_WIDTH,
  PET_X,
  stepWorld,
  type World,
} from "../src/features/jump-game/utils/jumpWorld.ts"

const PET_HEIGHT = 30
const FRAME = 1 / 60

const withSmallRainbow = (x: number, petBottom: number): World => ({
  ...createWorld(),
  petY: petBottom - PET_HEIGHT,
  rainbows: [{ x, size: "small", passed: false }],
})

const underPetMiddle = PET_X + PET_WIDTH / 2 - 12

test("pet walking into the middle of a rainbow hits it", () => {
  assert.equal(hitsRainbow(withSmallRainbow(underPetMiddle, GROUND_Y)), true)
})

test("pet jumping clearly over a rainbow misses it", () => {
  assert.equal(hitsRainbow(withSmallRainbow(underPetMiddle, GROUND_Y - 12)), false)
})

test("pet grazing the rainbow's rounded shoulder gets through", () => {
  assert.equal(hitsRainbow(withSmallRainbow(PET_X + PET_WIDTH - 6, GROUND_Y - 9)), false)
})

const lastFrameInAir = () => {
  let world = stepWorld(jumpWorld(createWorld()), FRAME)
  while (!isOnGround(stepWorld(world, FRAME))) world = stepWorld(world, FRAME)
  return world
}

test("jump pressed just before landing happens on landing", () => {
  const landed = stepWorld(jumpWorld(lastFrameInAir()), FRAME)
  assert.ok(landed.velocityY < 0)
})

test("jump pressed long before landing is forgotten", () => {
  let world = jumpWorld(stepWorld(jumpWorld(createWorld()), FRAME))
  while (!isOnGround(world)) world = stepWorld(world, FRAME)
  assert.equal(world.velocityY, 0)
})
