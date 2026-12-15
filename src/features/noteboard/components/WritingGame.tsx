import { useRef, useState, type ChangeEvent, type CSSProperties, type FormEvent } from "react"
import SpriteStrip from "../../../shared/components/SpriteStrip"
import arrow from "../../room/assets/images/arrow.png"
import check from "../assets/images/check.png"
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
  const [solved, setSolved] = useState<ReadonlySet<number>>(new Set())
  const inputRef = useRef<HTMLInputElement>(null)
  const petType = usePetChoiceStore((state) => state.petType)

  const target = WORDS[wordIndex]
  const picture = WORD_PICTURES[target]
  const pictureStyle = { "--picture-width": picture.width } as CSSProperties
  const isRight = status === "right"
  const isSolved = solved.has(wordIndex)
  const allSolved = solved.size === WORDS.length
  const petSprites = PET_SPRITES[petType]
  const petSprite = isRight ? petSprites.dance : petSprites.idle
  const feedback = isRight && allSolved ? ALL_DONE : FEEDBACK[status]

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTyped(event.target.value)
    setStatus("writing")
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!typed.trim()) return
    const isCorrect = checkWord(target, typed)
    setStatus(isCorrect ? "right" : "wrong")
    if (isCorrect) setSolved(new Set(solved).add(wordIndex))
  }

  const goToWord = (index: number, focusInput = true) => {
    setWordIndex(index)
    setTyped("")
    setStatus("writing")
    if (focusInput) inputRef.current?.focus()
  }

  const stepIndex = (step: 1 | -1) => (wordIndex + step + WORDS.length) % WORDS.length

  const browse = (step: 1 | -1) => goToWord(stepIndex(step), false)

  const restart = () => {
    setSolved(new Set())
    goToWord(0)
  }

  return (
    <form className="writing-game" onSubmit={handleSubmit}>
      <h2 className="writing-game__title">Skriv ordet</h2>
      <p className="writing-game__progress">
        Ord {wordIndex + 1} av {WORDS.length}
        {isSolved && <span className="writing-game__solved"> · Klarat!</span>}
      </p>
      <ol className="writing-game__checklist" aria-label={`${solved.size} av ${WORDS.length} ord klarade`}>
        {WORDS.map((word, index) => (
          <li key={word}>
            <button
              type="button"
              className="writing-game__check"
              aria-label={solved.has(index) ? `${word}, klarat` : word}
              aria-current={index === wordIndex ? "true" : undefined}
              onClick={() => goToWord(index, false)}
            >
              {solved.has(index) && <img src={check} alt="" draggable={false} />}
            </button>
          </li>
        ))}
      </ol>
      <div className="writing-game__browse">
        <button
          type="button"
          className="writing-game__arrow writing-game__arrow--previous"
          aria-label="Bläddra till förra ordet"
          onClick={() => browse(-1)}
        >
          <img src={arrow} alt="" draggable={false} />
        </button>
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
        <button type="button" className="writing-game__arrow" aria-label="Bläddra till nästa ord" onClick={() => browse(1)}>
          <img src={arrow} alt="" draggable={false} />
        </button>
      </div>
      <p className="writing-game__word" aria-live="polite">{target}</p>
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
        {isRight && !allSolved && (
          <button type="button" className="writing-game__button" onClick={() => goToWord(stepIndex(1))} ref={focusOnMount}>
            Nästa ord
          </button>
        )}
        {isRight && allSolved && (
          <button type="button" className="writing-game__button" onClick={restart} ref={focusOnMount}>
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
