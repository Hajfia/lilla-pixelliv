import paintingChick from "../assets/images/painting-chick.png"
import paintingChickSmall from "../assets/images/painting-chick-small.png"
import paintingCat from "../assets/images/painting-cat.png"
import paintingCatSmall from "../assets/images/painting-cat-small.png"
import type { PetType } from "../../pet/store/petChoiceStore"

type PaintingImage = {
  small: string
  zoom: string
  alt: string
}

export const PAINTING_IMAGES: Record<PetType, PaintingImage> = {
  chick: { small: paintingChickSmall, zoom: paintingChick, alt: "Tavla med en kyckling" },
  cat: { small: paintingCatSmall, zoom: paintingCat, alt: "Tavla med en katt" },
}
