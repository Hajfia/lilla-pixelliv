import type { Sprite } from "../../pet/utils/petSprites"
import {
  GAME_WIDTH,
  GROUND_Y,
  isOnGround,
  PET_WIDTH,
  PET_X,
  petBottom,
  RAINBOW_SIZES,
  type RainbowSize,
  type World,
} from "./jumpWorld"

export type GameImages = {
  pet: HTMLImageElement
  walk: Sprite
  rainbows: Record<RainbowSize, HTMLImageElement>
  sky: HTMLImageElement
  clouds: HTMLImageElement
  hills: HTMLImageElement
  ground: HTMLImageElement
}

const CELL = 50
const CELL_CENTER_X = 25
const CELL_FEET_Y = 48

const CLOUDS_Y = 6
const HILLS_Y = GROUND_Y - 40
const GRASS_TIPS = 4

const CLOUDS_PARALLAX = 0.1
const HILLS_PARALLAX = 0.5

const drawStrip = (context: CanvasRenderingContext2D, image: HTMLImageElement, offset: number, y: number) => {
  const start = -(Math.round(offset) % image.width)
  for (let x = start; x < GAME_WIDTH; x += image.width) context.drawImage(image, x, y)
}

const walkFrame = (world: World, walk: Sprite) => {
  if (!isOnGround(world)) return 0
  const frameSeconds = walk.duration / walk.frames / 1000
  return Math.floor(world.time / frameSeconds) % walk.frames
}

const drawPet = (context: CanvasRenderingContext2D, world: World, { pet, walk }: GameImages) => {
  const left = Math.round(PET_X + PET_WIDTH / 2 - CELL_CENTER_X)
  const top = Math.round(petBottom(world) - CELL_FEET_Y)
  const frame = walkFrame(world, walk)

  context.save()
  context.translate(left + CELL, top)
  context.scale(-1, 1)
  context.drawImage(pet, frame * CELL, 0, CELL, CELL, 0, 0, CELL, CELL)
  context.restore()
}

export const drawWorld = (context: CanvasRenderingContext2D, world: World, images: GameImages) => {
  context.imageSmoothingEnabled = false

  context.drawImage(images.sky, 0, 0)
  drawStrip(context, images.clouds, world.distance * CLOUDS_PARALLAX, CLOUDS_Y)
  drawStrip(context, images.hills, world.distance * HILLS_PARALLAX, HILLS_Y)
  drawStrip(context, images.ground, world.distance, GROUND_Y - GRASS_TIPS)

  world.rainbows.forEach((rainbow) => {
    const { height } = RAINBOW_SIZES[rainbow.size]
    context.drawImage(images.rainbows[rainbow.size], Math.round(rainbow.x), GROUND_Y - height)
  })

  drawPet(context, world, images)
}
