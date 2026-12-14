import { useEffect, type CSSProperties } from "react"
import cover from "../assets/images/cover.png"
import { useMp3Store } from "../store/mp3Store"
import { spokenTime } from "../utils/spokenTime"
import "../assets/scss/Mp3Player.scss"

const Mp3Player = () => {
  const tracks = useMp3Store((state) => state.tracks)
  const loadTracks = useMp3Store((state) => state.loadTracks)
  const currentIndex = useMp3Store((state) => state.currentIndex)
  const isPlaying = useMp3Store((state) => state.isPlaying)
  const progress = useMp3Store((state) => state.progress)
  const duration = useMp3Store((state) => state.duration)
  const toggle = useMp3Store((state) => state.toggle)
  const next = useMp3Store((state) => state.next)
  const prev = useMp3Store((state) => state.prev)
  const seek = useMp3Store((state) => state.seek)
  const status = useMp3Store((state) => state.status)

  const track = tracks[currentIndex]
  const disabled = status !== "ready"

  useEffect(() => {
    loadTracks()
  }, [loadTracks])

  return (
    <div className="mp3-player">
      <img src={cover} alt="Omslag med en tjej vid havet i solnedgången och en hoppande delfin" className="mp3-player__cover" />
      {status === "error" ? (
        <div className="mp3-player__info" role="alert">
          <p className="mp3-player__title">Musiken kunde inte laddas</p>
          <button type="button" className="mp3-player__retry" onClick={() => loadTracks()}>
            Försök igen
          </button>
        </div>
      ) : (
        <div className="mp3-player__info" aria-live="polite">
          <p className="mp3-player__title">
            <span aria-hidden="true">♪ </span>
            {track ? <span lang="en">{track.title}</span> : "Laddar musik…"}
          </p>
          {track && <p className="mp3-player__artist">{track.artist}</p>}
        </div>
      )}
      <input
        type="range"
        className="mp3-player__slider mp3-player__slider--progress"
        min={0}
        max={1}
        step="any"
        value={progress}
        disabled={disabled}
        onChange={(event) => seek(event.target.valueAsNumber)}
        aria-label="Spola i låten"
        aria-valuetext={duration ? `${spokenTime(progress * duration)} av ${spokenTime(duration)}` : undefined}
        style={{ "--fill": `${progress * 100}%` } as CSSProperties}
      />
      <div className="mp3-player__controls">
        <button type="button" className="mp3-player__button" onClick={prev} disabled={disabled} aria-label="Föregående låt">
          ◀◀
        </button>
        <button
          type="button"
          className="mp3-player__button mp3-player__button--play"
          onClick={toggle}
          disabled={disabled}
          aria-label={isPlaying ? "Pausa" : "Spela"}
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>
        <button type="button" className="mp3-player__button" onClick={next} disabled={disabled} aria-label="Nästa låt">
          ▶▶
        </button>
      </div>
      {track && (
        <a
          className="mp3-player__link"
          href={track.link}
          target="_blank"
          rel="noreferrer"
          aria-label="Lyssna på Apple Music, öppnas i ny flik"
        >
          Apple Music
          <svg className="mp3-player__arrow" viewBox="0 0 5 5" aria-hidden="true">
            <path d="M1 0h4v1h-4zM4 1h1v3h-1zM3 1h1v1h-1zM2 2h1v1h-1zM1 3h1v1h-1zM0 4h1v1h-1z" />
          </svg>
        </a>
      )}
    </div>
  )
}

export default Mp3Player
