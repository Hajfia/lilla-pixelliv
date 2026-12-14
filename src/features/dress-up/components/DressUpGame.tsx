import type { CSSProperties } from "react"
import background from "../../room/assets/images/background-640.png"
import mirror from "../../room/assets/images/mirror.png"
import clothesRack from "../../room/assets/images/clothes-rack.png"
import dollBody from "../assets/images/doll-body.png"
import dollHair from "../assets/images/doll-hair.png"
import { PET_SPRITES } from "../../pet/utils/petSprites"
import { usePetChoiceStore } from "../../pet/store/petChoiceStore"
import "../assets/scss/DressUpGame.scss"

const place = (x: number, y: number, width: number) => ({ "--x": x, "--y": y, "--width": width }) as CSSProperties

const DressUpGame = () => {
  const petSprites = PET_SPRITES[usePetChoiceStore((state) => state.petType)]
  const idle = petSprites.idle
  const spriteStyle = { "--frames": idle.frames, "--duration": `${idle.duration}ms` } as CSSProperties

  return (
    <div className="dress-up">
      <img src={background} alt="" className="dress-up__item dress-up__background" style={place(-300, -340, 1280)} />
      <img src={mirror} alt="" className="dress-up__item" style={place(24, 20, 45)} />
      <img src={clothesRack} alt="" className="dress-up__item" style={place(8, 112, 90)} />
      <div className="dress-up__item" style={place(128, 34, 65)} role="img" aria-label="Docka">
        <img src={dollBody} alt="" className="dress-up__layer" />
        <img src={dollHair} alt="" className="dress-up__layer" />
      </div>
      <span className="dress-up__item sprite" style={{ ...place(200, 146, 50), ...spriteStyle }} role="img" aria-label={petSprites.label}>
        <img src={idle.src} alt="" className="sprite__strip" />
      </span>
    </div>
  )
}

export default DressUpGame
