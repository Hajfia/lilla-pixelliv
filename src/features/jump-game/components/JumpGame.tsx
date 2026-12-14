import { useId } from "react"
import { useJumpGame } from "../hooks/useJumpGame"
import { GAME_HEIGHT, GAME_WIDTH } from "../utils/jumpWorld"
import "../assets/scss/JumpGame.scss"

const rainbowText = (score: number) => (score === 1 ? "1 regnbåge" : `${score} regnbågar`)

const JumpGame = () => {
  const { canvasRef, status, score, press, restart } = useJumpGame()
  const messageId = useId()

  return (
    <div className="jump-game">
      <canvas
        ref={canvasRef}
        className="jump-game__canvas"
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        onPointerDown={press}
        aria-hidden="true"
      />
      <p className="jump-game__score">
        {score}
      </p>
      {status === "ready" && (
        <div className="jump-game__message">
          <p id={messageId}>Hoppa med ↑ eller tryck på skärmen</p>
          <button type="button" className="jump-game__button" onClick={restart} aria-describedby={messageId} autoFocus>
            Starta
          </button>
        </div>
      )}
      {status === "over" && (
        <div className="jump-game__message">
          <p id={messageId}>Du hoppade över {rainbowText(score)}!</p>
          <button type="button" className="jump-game__button" onClick={restart} aria-describedby={messageId} autoFocus>
            Spela igen
          </button>
        </div>
      )}
    </div>
  )
}

export default JumpGame
