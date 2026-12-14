import arrow from "../assets/images/arrow.png"
import { usePetChoiceStore } from "../../pet/store/petChoiceStore"
import { PAINTING_IMAGES } from "../utils/paintingImages"
import "../assets/scss/PaintingZoom.scss"

const PaintingZoom = () => {
  const petType = usePetChoiceStore((state) => state.petType)
  const nextPet = usePetChoiceStore((state) => state.nextPet)
  const previousPet = usePetChoiceStore((state) => state.previousPet)
  const painting = PAINTING_IMAGES[petType]

  return (
    <div className="painting-zoom">
      <button type="button" className="painting-zoom__arrow painting-zoom__arrow--previous" aria-label="Byt till förra djuret" onClick={previousPet}>
        <img src={arrow} alt="" draggable={false} />
      </button>
      <img src={painting.zoom} alt={painting.alt} className="painting-zoom__image" />
      <button type="button" className="painting-zoom__arrow painting-zoom__arrow--next" aria-label="Byt till nästa djur" onClick={nextPet}>
        <img src={arrow} alt="" draggable={false} />
      </button>
    </div>
  )
}

export default PaintingZoom
