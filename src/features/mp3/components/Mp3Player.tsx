import type { CSSProperties } from "react"
import { cover, tracks } from "../tracks"
import { useMp3Store } from "../store/mp3Store"
import "../assets/scss/Mp3Player.scss"

const Mp3Player = () => {
  const currentIndex = useMp3Store((state) => state.currentIndex)
  const isPlaying = useMp3Store((state) => state.isPlaying)
  const progress = useMp3Store((state) => state.progress)
  const toggle = useMp3Store((state) => state.toggle)
  const next = useMp3Store((state) => state.next)
  const prev = useMp3Store((state) => state.prev)
  const seek = useMp3Store((state) => state.seek)

  return (
    <div className="mp3-player">
      <img src={cover} alt="Omslag till albumet Midnight Sun" className="mp3-player__cover" />
      <p className="mp3-player__title" aria-live="polite">
        <span aria-hidden="true">♪ </span>
        {tracks[currentIndex].title}
      </p>
      <input
        type="range"
        className="mp3-player__slider mp3-player__slider--progress"
        min={0}
        max={1}
        step="any"
        value={progress}
        onChange={(event) => seek(event.target.valueAsNumber)}
        aria-label="Spola i låten"
        style={{ "--fill": `${progress * 100}%` } as CSSProperties}
      />
      <div className="mp3-player__controls">
        <button type="button" className="mp3-player__button" onClick={prev} aria-label="Föregående låt">
          ◀◀
        </button>
        <button
          type="button"
          className="mp3-player__button mp3-player__button--play"
          onClick={toggle}
          aria-label={isPlaying ? "Pausa" : "Spela"}
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>
        <button type="button" className="mp3-player__button" onClick={next} aria-label="Nästa låt">
          ▶▶
        </button>
      </div>
    </div>
  )
}

export default Mp3Player
