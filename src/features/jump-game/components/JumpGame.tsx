import { useId, useRef } from "react"
import { useJumpGame } from "../hooks/useJumpGame"
import { GAME_HEIGHT, GAME_WIDTH } from "../utils/jumpWorld"
import trashBin from "../../dress-up/assets/images/trash-bin.png"
import "../assets/scss/JumpGame.scss"

const rainbowText = (score: number) => (score === 1 ? "1 regnbåge" : `${score} regnbågar`)

const JumpGame = () => {
  const { canvasRef, status, score, highScore, isNewRecord, isConfirmingClear, clearRecord, press, restart } = useJumpGame()
  const messageId = useId()
  const playButtonRef = useRef<HTMLButtonElement>(null)

  const handleClear = () => {
    if (isConfirmingClear) playButtonRef.current?.focus()
    clearRecord()
  }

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
      <div className="jump-game__record">
        <p>Rekord {highScore}</p>
        {status !== "playing" && highScore > 0 && (
          <button
            type="button"
            className="jump-game__clear"
            aria-label={isConfirmingClear ? "Säker? Tryck igen för att radera rekordet" : "Radera rekordet"}
            onClick={handleClear}
          >
            <img src={trashBin} alt="" draggable={false} />
          </button>
        )}
        <p role="status">{isConfirmingClear && "Säker? Tryck igen"}</p>
      </div>
      {status === "ready" && (
        <div className="jump-game__message">
          <p id={messageId}>Hoppa med ↑ eller tryck på skärmen</p>
          <button ref={playButtonRef} type="button" className="jump-game__button" onClick={restart} aria-describedby={messageId} autoFocus>
            Starta
          </button>
        </div>
      )}
      {status === "over" && (
        <div className="jump-game__message">
          <p id={messageId}>
            {isNewRecord && (
              <>
                Nytt rekord!
                <br />
              </>
            )}
            Du hoppade över {rainbowText(score)}!
          </p>
          <button ref={playButtonRef} type="button" className="jump-game__button" onClick={restart} aria-describedby={messageId} autoFocus>
            Spela igen
          </button>
        </div>
      )}
    </div>
  )
}

export default JumpGame
