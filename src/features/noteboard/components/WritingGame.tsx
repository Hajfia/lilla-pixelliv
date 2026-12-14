import { useState, type ChangeEvent, type FormEvent } from "react"
import { checkWord } from "../utils/checkWord"
import "../assets/scss/WritingGame.scss"

type Status = "writing" | "right" | "wrong"

const FEEDBACK: Record<Status, string> = {
  writing: "",
  right: "Rätt! Bra skrivet!",
  wrong: "Nästan! Försök igen.",
}

const TARGET = "katt"

const WritingGame = () => {
  const [typed, setTyped] = useState("")
  const [status, setStatus] = useState<Status>("writing")

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTyped(event.target.value)
    setStatus("writing")
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!typed.trim()) return
    setStatus(checkWord(TARGET, typed) ? "right" : "wrong")
  }

  return (
    <form className="writing-game" onSubmit={handleSubmit}>
      <h2 className="writing-game__title">Skriv ordet</h2>
      <p className="writing-game__word">{TARGET}</p>
      <label className="writing-game__label" htmlFor="writing-game-input">
        Skriv av ordet här
      </label>
      <input
        id="writing-game-input"
        className="writing-game__input"
        value={typed}
        onChange={handleChange}
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        data-autofocus
      />
      <button type="submit" className="writing-game__button">
        OK
      </button>
      <p className={`writing-game__feedback writing-game__feedback--${status}`} role="status">
        {FEEDBACK[status]}
      </p>
    </form>
  )
}

export default WritingGame
