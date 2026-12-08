import { create } from "zustand"
import { tracks } from "../tracks"

const audio = new Audio()

type Mp3State = {
  currentIndex: number
  isPlaying: boolean
  progress: number
  toggle: () => void
  next: () => void
  prev: () => void
  seek: (fraction: number) => void
}

export const useMp3Store = create<Mp3State>()((set, get) => {
  const play = () => {
    audio.play().then(
      () => set({ isPlaying: true }),
      () => set({ isPlaying: false }),
    )
  }

  const goTo = (index: number) => {
    const wrapped = (index + tracks.length) % tracks.length
    audio.src = tracks[wrapped].src
    set({ currentIndex: wrapped, progress: 0 })
    if (get().isPlaying) play()
  }

  audio.src = tracks[0].src
  audio.volume = 0.7
  audio.addEventListener("ended", () => goTo(get().currentIndex + 1))
  audio.addEventListener("timeupdate", () => {
    set({ progress: audio.currentTime / audio.duration || 0 })
  })

  return {
    currentIndex: 0,
    isPlaying: false,
    progress: 0,
    toggle: () => {
      if (get().isPlaying) {
        audio.pause()
        set({ isPlaying: false })
      } else {
        play()
      }
    },
    next: () => goTo(get().currentIndex + 1),
    prev: () => goTo(get().currentIndex - 1),
    seek: (fraction) => {
      if (!audio.duration) return
      audio.currentTime = fraction * audio.duration
      set({ progress: fraction })
    },
  }
})
