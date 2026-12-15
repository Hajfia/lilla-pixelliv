import topPinkTank from "../assets/images/clothes/top-pink-tank.png"
import topNavyStar from "../assets/images/clothes/top-navy-star.png"
import topCherryTee from "../assets/images/clothes/top-cherry-tee.png"
import topRedHoodie from "../assets/images/clothes/top-red-hoodie.png"
import topLilacBlouse from "../assets/images/clothes/top-lilac-blouse.png"
import topPinkBolero from "../assets/images/clothes/top-pink-bolero.png"
import topBlueSweater from "../assets/images/clothes/top-blue-sweater.png"
import topCreamKnit from "../assets/images/clothes/top-cream-knit.png"
import topPinkJersey from "../assets/images/clothes/top-pink-jersey.png"
import dressSparkly from "../assets/images/clothes/dress-sparkly.png"
import dressSparklySparkle from "../assets/images/clothes/dress-sparkly-sparkle.png"
import bottomPinkPleated from "../assets/images/clothes/bottom-pink-pleated.png"
import bottomDenimBuckle from "../assets/images/clothes/bottom-denim-buckle.png"
import bottomPinkPlaid from "../assets/images/clothes/bottom-pink-plaid.png"
import bottomDenimBlackBelt from "../assets/images/clothes/bottom-denim-black-belt.png"
import bottomDarkDenim from "../assets/images/clothes/bottom-dark-denim.png"
import bottomDenimRuffle from "../assets/images/clothes/bottom-denim-ruffle.png"
import bottomCreamPleated from "../assets/images/clothes/bottom-cream-pleated.png"
import bottomPinkCorduroy from "../assets/images/clothes/bottom-pink-corduroy.png"
import bottomBlackLeggings from "../assets/images/clothes/bottom-black-leggings.png"
import shoesPinkSneakers from "../assets/images/clothes/shoes-pink-sneakers.png"
import shoesStarBoots from "../assets/images/clothes/shoes-star-boots.png"
import shoesPinkMaryJanes from "../assets/images/clothes/shoes-pink-mary-janes.png"
import shoesBlackLoafers from "../assets/images/clothes/shoes-black-loafers.png"
import shoesBlackMaryJanes from "../assets/images/clothes/shoes-black-mary-janes.png"
import shoesBuckleBoots from "../assets/images/clothes/shoes-buckle-boots.png"
import shoesWhiteFlats from "../assets/images/clothes/shoes-white-flats.png"
import shoesMoonBoots from "../assets/images/clothes/shoes-moon-boots.png"
import shoesFurBoots from "../assets/images/clothes/shoes-fur-boots.png"
import shoesPinkHeels from "../assets/images/clothes/shoes-pink-heels.png"

export const SLOTS = ["top", "bottom", "shoes"] as const
export type Slot = (typeof SLOTS)[number]

export type Garment = {
  src: string
  label: string
  dress?: boolean
  boots?: boolean
  sparkle?: string
}

export const SLOT_LABELS: Record<Slot, { name: string; nothing: string }> = {
  top: { name: "tröja", nothing: "ingen tröja" },
  bottom: { name: "kjol eller byxor", nothing: "ingen kjol eller byxor" },
  shoes: { name: "skor", nothing: "barfota" },
}

type DollZone = { x: number; y: number; width: number; height: number }

export const DOLL_ZONES: Record<Slot, DollZone> = {
  top: { x: 12, y: 46, width: 42, height: 29 },
  bottom: { x: 12, y: 75, width: 42, height: 30 },
  shoes: { x: 11, y: 126, width: 48, height: 34 },
}

export const DRESS_ZONE: DollZone = { x: 14, y: 50, width: 40, height: 55 }

export const WARDROBE: Record<Slot, Garment[]> = {
  top: [
    { src: topPinkTank, label: "rosa linne med stjärna" },
    { src: topNavyStar, label: "mörkblå tröja med stjärna" },
    { src: topCherryTee, label: "vit t-shirt med körsbär" },
    { src: topRedHoodie, label: "röd luvtröja med hjärta" },
    { src: topLilacBlouse, label: "lila blus med rosett" },
    { src: topPinkBolero, label: "vitt linne med rosa bolero" },
    { src: topBlueSweater, label: "ljusblå tröja med hjärta" },
    { src: topCreamKnit, label: "vit stickad polotröja" },
    { src: topPinkJersey, label: "rosa t-shirt med en femma" },
    { src: dressSparkly, label: "glittrig rosa klänning", dress: true, sparkle: dressSparklySparkle },
  ],
  bottom: [
    { src: bottomPinkPleated, label: "rosa veckad kjol" },
    { src: bottomDenimBuckle, label: "jeanskjol med silverspänne" },
    { src: bottomPinkPlaid, label: "rosarutig veckad kjol" },
    { src: bottomDenimBlackBelt, label: "jeanskjol med svart skärp" },
    { src: bottomDarkDenim, label: "mörk jeanskjol med hjärta" },
    { src: bottomDenimRuffle, label: "jeanskjol med volanger" },
    { src: bottomCreamPleated, label: "vit veckad kjol" },
    { src: bottomPinkCorduroy, label: "rosa manchesterkjol" },
    { src: bottomBlackLeggings, label: "svarta leggings med vitt skärp" },
  ],
  shoes: [
    { src: shoesPinkSneakers, label: "rosa sneakers" },
    { src: shoesStarBoots, label: "mörka kängor med stjärnor", boots: true },
    { src: shoesPinkMaryJanes, label: "randiga strumpor och rosa skor" },
    { src: shoesBlackLoafers, label: "svarta loafers med hjärta" },
    { src: shoesBlackMaryJanes, label: "vita strumpor och svarta skor" },
    { src: shoesBuckleBoots, label: "svarta kängor med spännen", boots: true },
    { src: shoesWhiteFlats, label: "vita ballerinaskor" },
    { src: shoesMoonBoots, label: "svarta fluffiga vinterkängor", boots: true },
    { src: shoesFurBoots, label: "svarta stövlar med pälskant" },
    { src: shoesPinkHeels, label: "rosa klackskor" },
  ],
}
