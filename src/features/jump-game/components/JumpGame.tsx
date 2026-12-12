import { useJumpGame } from "../hooks/useJumpGame"
import { GAME_HEIGHT, GAME_WIDTH } from "../utils/jumpWorld"
import "../assets/scss/JumpGame.scss"

const rainbowText = (score: number) => (score === 1 ? "1 regnbåge" : `${score} regnbågar`)

const JumpGame = () => {
  const { canvasRef, status, score, press, restart } = useJumpGame()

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
      <p className="jump-game__score" aria-live="polite">
        {score}
      </p>
      {status === "ready" && <p className="jump-game__message">Tryck ↑ eller på skärmen för att börja</p>}
      {status === "over" && (
        <div className="jump-game__message">
          <p>Du hoppade över {rainbowText(score)}!</p>
          <button type="button" className="jump-game__button" onClick={restart} autoFocus>
            Spela igen
          </button>
        </div>
      )}
    </div>
  )
}

export default JumpGame
