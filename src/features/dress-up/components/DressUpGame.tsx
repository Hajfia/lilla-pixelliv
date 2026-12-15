import { Fragment, type CSSProperties } from "react"
import background from "../../room/assets/images/background-640.png"
import mirror from "../../room/assets/images/mirror.png"
import bookShelf from "../../room/assets/images/book-shelf.png"
import arrow from "../../room/assets/images/arrow.png"
import dollBody from "../assets/images/doll-body.png"
import dollHair from "../assets/images/doll-hair.png"
import dice from "../assets/images/dice.png"
import curtain from "../assets/images/curtain.png"
import trashBin from "../assets/images/trash-bin.png"
import SpriteStrip from "../../../shared/components/SpriteStrip"
import { PET_SPRITES } from "../../pet/utils/petSprites"
import { usePetChoiceStore } from "../../pet/store/petChoiceStore"
import { useDressUp } from "../hooks/useDressUp"
import { DOLL_ZONES, DRESS_ZONE, SLOTS, SLOT_LABELS, WARDROBE, type Slot } from "../utils/wardrobe"
import { ACCESSORIES, ACCESSORY_NAMES, type AccessoryName } from "../utils/accessories"
import { LIPSTICK_SPOT } from "../utils/lipsticks"
import { FLOOR_SHOES, RACK, RACK_GARMENTS } from "../utils/rack"
import "../assets/scss/DressUpGame.scss"

const ARROW_ROWS: { slot: Slot; y: number }[] = [
  { slot: "top", y: 87 },
  { slot: "bottom", y: 110 },
  { slot: "shoes", y: 170 },
]

const LAYER_ORDER: Slot[] = ["shoes", "bottom", "top"]
const BOOTS_LAYER_ORDER: Slot[] = ["bottom", "shoes", "top"]
const SHELF_Y = [66, 104]

const place = (x: number, y: number, width: number) => ({ "--x": x, "--y": y, "--width": width }) as CSSProperties

const DressUpGame = () => {
  const petSprites = PET_SPRITES[usePetChoiceStore((state) => state.petType)]
  const { outfit, worn, step, wear, accessories, toggleAccessory, lipstick, nextLipstick, randomize, clearAll, announcement } = useDressUp()

  const layerOrder = worn.shoes?.boots ? BOOTS_LAYER_ORDER : LAYER_ORDER
  const wornAccessories = ACCESSORY_NAMES.filter((name) => accessories[name])

  const dollLabel = [
    ...SLOTS.map((slot) => worn[slot]?.label ?? SLOT_LABELS[slot].nothing),
    ...wornAccessories.map((name) => ACCESSORIES[name].label),
    lipstick.label,
  ].join(", ")

  const renderWorn = (name: AccessoryName) => {
    const { label, worn: placement } = ACCESSORIES[name]
    return (
      <button
        key={name}
        type="button"
        className="dress-up__item dress-up__accessory"
        style={place(placement.x, placement.y, placement.width)}
        aria-label={`Ta av ${label}`}
        onClick={() => toggleAccessory(name)}
      >
        <img src={placement.src} alt="" draggable={false} />
      </button>
    )
  }

  return (
    <div className="dress-up">
      <img src={background} alt="" className="dress-up__item dress-up__background" style={place(-300, -305, 1200)} />
      <img src={mirror} alt="" className="dress-up__item" style={place(30, 6, 45)} />
      <img src={RACK.src} alt="" className="dress-up__item" style={place(RACK.x, RACK.y, RACK.width)} />
      {RACK_GARMENTS.map(({ slot, index, src, image, hit }) => {
        const isWorn = outfit[slot] === index
        return (
          <Fragment key={src}>
            <button
              type="button"
              className="dress-up__item dress-up__hit"
              style={{ ...place(hit.x, hit.y, hit.width), "--height": hit.height } as CSSProperties}
              aria-label={WARDROBE[slot][index].label}
              aria-pressed={isWorn}
              onClick={() => wear(slot, index)}
            />
            <img
              src={src}
              alt=""
              className={isWorn ? "dress-up__item dress-up__rack-garment dress-up__rack-garment--taken" : "dress-up__item dress-up__rack-garment"}
              style={place(image.x, image.y, image.width)}
            />
          </Fragment>
        )
      })}
      {FLOOR_SHOES.map(({ index, src, x, y, width }) => {
        const isWorn = outfit.shoes === index
        return (
          <button
            key={src}
            type="button"
            className={isWorn ? "dress-up__item dress-up__accessory dress-up__accessory--taken" : "dress-up__item dress-up__accessory"}
            style={place(x, y, width)}
            aria-label={WARDROBE.shoes[index].label}
            aria-pressed={isWorn}
            onClick={() => wear("shoes", index)}
          >
            <img src={src} alt="" draggable={false} />
          </button>
        )
      })}
      <img src={curtain} alt="" className="dress-up__item" style={place(105, 7, 110)} />
      {SHELF_Y.map((y) => (
        <img key={y} src={bookShelf} alt="" className="dress-up__item" style={place(246, y, 62)} />
      ))}
      {ACCESSORY_NAMES.map((name) => {
        const { label, shelf } = ACCESSORIES[name]
        const isWorn = accessories[name]
        return (
          <button
            key={name}
            type="button"
            className={isWorn ? "dress-up__item dress-up__accessory dress-up__accessory--taken" : "dress-up__item dress-up__accessory"}
            style={place(shelf.x, shelf.y, shelf.width)}
            aria-label={label}
            aria-pressed={isWorn}
            onClick={() => toggleAccessory(name)}
          >
            <img src={shelf.src} alt="" draggable={false} />
          </button>
        )
      })}
      <button
        type="button"
        className="dress-up__item dress-up__accessory"
        style={place(LIPSTICK_SPOT.x, LIPSTICK_SPOT.y, LIPSTICK_SPOT.width)}
        aria-label={`Läppstift, byt färg. Nu: ${lipstick.label}`}
        onClick={nextLipstick}
      >
        <img src={lipstick.tube} alt="" draggable={false} />
      </button>
      <SpriteStrip {...petSprites.idle} className="dress-up__item" style={place(212, 142, 50)} role="img" aria-label={petSprites.label} />
      <div className="dress-up__item dress-up__doll" style={place(128, 34, 65)} role="group" aria-label={`Docka: ${dollLabel}`}>
        <img src={dollBody} alt="" className="dress-up__layer" />
        {lipstick.lips && <img src={lipstick.lips} alt="" className="dress-up__layer" />}
        {layerOrder.map((slot) => {
          const garment = worn[slot]
          const index = outfit[slot]
          if (!garment || index === null) return null
          const zone = garment.dress ? DRESS_ZONE : DOLL_ZONES[slot]
          return (
            <Fragment key={slot}>
              <button
                type="button"
                className="dress-up__item dress-up__hit"
                style={{ ...place(zone.x, zone.y, zone.width), "--height": zone.height } as CSSProperties}
                aria-label={`Ta av ${garment.label}`}
                onClick={() => wear(slot, index)}
              />
              <img src={garment.src} alt="" className="dress-up__layer dress-up__garment" />
            </Fragment>
          )
        })}
        {worn.top?.sparkle && (
          <SpriteStrip src={worn.top.sparkle} frames={8} duration={1120} className="dress-up__layer" />
        )}
        {wornAccessories.filter((name) => !ACCESSORIES[name].overHair).map(renderWorn)}
        <img src={dollHair} alt="" className="dress-up__layer" />
        {wornAccessories.filter((name) => ACCESSORIES[name].overHair).map(renderWorn)}
      </div>
      {ARROW_ROWS.map(({ slot, y }) => (
        <Fragment key={slot}>
          <button
            type="button"
            className="dress-up__item dress-up__arrow dress-up__arrow--previous"
            style={place(105, y, 19)}
            aria-label={`Föregående ${SLOT_LABELS[slot].name}`}
            onClick={() => step(slot, -1)}
          >
            <img src={arrow} alt="" draggable={false} />
          </button>
          <button
            type="button"
            className="dress-up__item dress-up__arrow"
            style={place(197, y, 19)}
            aria-label={`Nästa ${SLOT_LABELS[slot].name}`}
            onClick={() => step(slot, 1)}
          >
            <img src={arrow} alt="" draggable={false} />
          </button>
        </Fragment>
      ))}
      <button
        type="button"
        className="dress-up__item dress-up__dice"
        style={place(262, 172, 20)}
        aria-label="Slumpa en outfit"
        onClick={randomize}
      >
        <img src={dice} alt="" draggable={false} />
      </button>
      <button
        type="button"
        className="dress-up__item dress-up__trash"
        style={place(285, 168, 18)}
        aria-label="Ta av allt och börja om"
        onClick={clearAll}
      >
        <img src={trashBin} alt="" draggable={false} />
      </button>
      <p className="dress-up__announcement" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}

export default DressUpGame
