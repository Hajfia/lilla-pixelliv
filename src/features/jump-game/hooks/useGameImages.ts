import { useMemo } from "react"
import { usePetChoiceStore } from "../../pet/store/petChoiceStore"
import { PET_SPRITES } from "../../pet/utils/petSprites"
import clouds from "../assets/images/clouds.png"
import ground from "../assets/images/ground.png"
import hills from "../assets/images/hills.png"
import rainbowBig from "../assets/images/rainbow-big.png"
import rainbowSmall from "../assets/images/rainbow-small.png"
import sky from "../assets/images/sky.png"
import type { GameImages } from "../utils/drawWorld"
import { useImage } from "./useImage"

export const useGameImages = (): GameImages | null => {
  const petType = usePetChoiceStore((state) => state.petType)
  const walk = PET_SPRITES[petType].walk

  const pet = useImage(walk.src)
  const small = useImage(rainbowSmall)
  const big = useImage(rainbowBig)
  const skyImage = useImage(sky)
  const cloudsImage = useImage(clouds)
  const hillsImage = useImage(hills)
  const groundImage = useImage(ground)

  return useMemo(() => {
    if (!pet || !small || !big || !skyImage || !cloudsImage || !hillsImage || !groundImage) return null
    return {
      pet,
      walk,
      rainbows: { small, big },
      sky: skyImage,
      clouds: cloudsImage,
      hills: hillsImage,
      ground: groundImage,
    }
  }, [pet, walk, small, big, skyImage, cloudsImage, hillsImage, groundImage])
}
