import rackRail from "../assets/images/rack/rack-rail.png"
import rackCherryTee from "../assets/images/rack/rack-garment-0.png"
import rackPinkPlaid from "../assets/images/rack/rack-garment-1.png"
import rackRedHoodie from "../assets/images/rack/rack-garment-2.png"
import rackSparklyDress from "../assets/images/rack/rack-garment-3.png"
import rackBlackLeggings from "../assets/images/rack/rack-garment-4.png"
import topCherryTee from "../assets/images/clothes/top-cherry-tee.png"
import bottomPinkPlaid from "../assets/images/clothes/bottom-pink-plaid.png"
import topRedHoodie from "../assets/images/clothes/top-red-hoodie.png"
import dressSparkly from "../assets/images/clothes/dress-sparkly.png"
import bottomBlackLeggings from "../assets/images/clothes/bottom-black-leggings.png"
import boots from "../../room/assets/images/boots.png"
import heels from "../../room/assets/images/heels.png"
import shoesFurBoots from "../assets/images/clothes/shoes-fur-boots.png"
import shoesPinkHeels from "../assets/images/clothes/shoes-pink-heels.png"
import { WARDROBE, type Slot } from "./wardrobe"

const RACK_PIXELS = 60

export const RACK = { src: rackRail, x: 12, y: 70, width: 80 }

const toScene = (pixels: number) => (pixels * RACK.width) / RACK_PIXELS

type RackPixels = { x: number; y: number; width: number; height: number }

export type RackGarment = {
  slot: Slot
  index: number
  src: string
  image: { x: number; y: number; width: number }
  hit: RackPixels
}

const wardrobeIndex = (slot: Slot, src: string) => WARDROBE[slot].findIndex((garment) => garment.src === src)

const rackGarment = (slot: Slot, wardrobeSrc: string, src: string, image: Omit<RackPixels, "height">, hit: RackPixels): RackGarment => ({
  slot,
  index: wardrobeIndex(slot, wardrobeSrc),
  src,
  image: { x: RACK.x + toScene(image.x), y: RACK.y + toScene(image.y), width: toScene(image.width) },
  hit: {
    x: RACK.x + toScene(hit.x),
    y: RACK.y + toScene(hit.y),
    width: toScene(hit.width),
    height: toScene(hit.height),
  },
})

export const RACK_GARMENTS: RackGarment[] = [
  rackGarment("top", topCherryTee, rackCherryTee, { x: 9, y: 0, width: 11 }, { x: 9, y: 0, width: 9, height: 22 }),
  rackGarment("bottom", bottomPinkPlaid, rackPinkPlaid, { x: 17, y: 0, width: 11 }, { x: 18, y: 0, width: 6, height: 25 }),
  rackGarment("top", topRedHoodie, rackRedHoodie, { x: 24, y: 0, width: 13 }, { x: 24, y: 0, width: 10, height: 30 }),
  rackGarment("top", dressSparkly, rackSparklyDress, { x: 34, y: 0, width: 9 }, { x: 34, y: 0, width: 6, height: 37 }),
  rackGarment("bottom", bottomBlackLeggings, rackBlackLeggings, { x: 38, y: 0, width: 17 }, { x: 40, y: 0, width: 15, height: 49 }),
]

export const FLOOR_SHOES = [
  { index: wardrobeIndex("shoes", shoesFurBoots), src: boots, x: 24, y: 150, width: 30.7 },
  { index: wardrobeIndex("shoes", shoesPinkHeels), src: heels, x: 56, y: 162, width: 24 },
]
