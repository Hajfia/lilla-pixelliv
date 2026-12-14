import { useRef, useState, type ChangeEvent, type CSSProperties, type FormEvent } from "react"
import SpriteStrip from "../../../shared/components/SpriteStrip"
import { usePetChoiceStore } from "../../pet/store/petChoiceStore"
import { PET_SPRITES } from "../../pet/utils/petSprites"
import { checkWord } from "../utils/checkWord"
import { WORDS } from "../utils/words"
import { WORD_PICTURES } from "../utils/wordPictures"
import "../assets/scss/WritingGame.scss"

type Status = "writing" | "right" | "wrong"

const FEEDBACK: Record<Status, string> = {
  writing: "",
  right: "Rätt! Bra skrivet!",
  wrong: "Nästan! Försök igen.",
}

const ALL_DONE = "Rätt! Du klarade alla ord!"

const focusOnMount = (element: HTMLButtonElement | null) => element?.focus()

const WritingGame = () => {
  const [wordIndex, setWordIndex] = useState(0)
  const [typed, setTyped] = useState("")
  const [status, setStatus] = useState<Status>("writing")
  const inputRef = useRef<HTMLInputElement>(null)
  const petType = usePetChoiceStore((state) => state.petType)

  const target = WORDS[wordIndex]
  const picture = WORD_PICTURES[target]
  const pictureStyle = { "--picture-width": picture.width } as CSSProperties
  const isRight = status === "right"
  const isLastWord = wordIndex === WORDS.length - 1
  const petSprites = PET_SPRITES[petType]
  const petSprite = isRight ? petSprites.dance : petSprites.idle
  const feedback = isRight && isLastWord ? ALL_DONE : FEEDBACK[status]

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTyped(event.target.value)
    setStatus("writing")
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!typed.trim()) return
    setStatus(checkWord(target, typed) ? "right" : "wrong")
  }

  const goToWord = (index: number) => {
    setWordIndex(index)
    setTyped("")
    setStatus("writing")
    inputRef.current?.focus()
  }

  return (
    <form className="writing-game" onSubmit={handleSubmit}>
      <h2 className="writing-game__title">Skriv ordet</h2>
      <p className="writing-game__progress">
        Ord {wordIndex + 1} av {WORDS.length}
      </p>
      <div className="writing-game__row" aria-hidden="true">
        {picture.frames ? (
          <SpriteStrip
            key={target}
            src={picture.src}
            frames={picture.frames}
            duration={picture.duration ?? 1000}
            className="writing-game__picture"
            style={pictureStyle}
          />
        ) : (
          <img key={target} src={picture.src} alt="" className="writing-game__picture" style={pictureStyle} />
        )}
      </div>
      <p className="writing-game__word">{target}</p>
      <label className="writing-game__label" htmlFor="writing-game-input">
        Skriv av ordet här
      </label>
      <input
        ref={inputRef}
        id="writing-game-input"
        className="writing-game__input"
        value={typed}
        onChange={handleChange}
        readOnly={isRight}
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        data-autofocus
      />
      <div className="writing-game__actions">
        {!isRight && (
          <button type="submit" className="writing-game__button">
            OK
          </button>
        )}
        {isRight && !isLastWord && (
          <button type="button" className="writing-game__button" onClick={() => goToWord(wordIndex + 1)} ref={focusOnMount}>
            Nästa ord
          </button>
        )}
        {isRight && isLastWord && (
          <button type="button" className="writing-game__button" onClick={() => goToWord(0)} ref={focusOnMount}>
            Börja om
          </button>
        )}
        <SpriteStrip key={status} {...petSprite} className="writing-game__pet" aria-hidden="true" />
      </div>
      <p className={`writing-game__feedback writing-game__feedback--${status}`} role="status">
        {feedback}
      </p>
    </form>
  )
}

export default WritingGame
