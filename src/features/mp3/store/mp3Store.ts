import { create } from "zustand"
import { tracks } from "../tracks"

const audio = new Audio()

type Mp3State = {
  currentIndex: number
  isPlaying: boolean
  toggle: () => void
  next: () => void
  prev: () => void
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
    set({ currentIndex: wrapped })
    if (get().isPlaying) play()
  }

  audio.src = tracks[0].src
  audio.addEventListener("ended", () => goTo(get().currentIndex + 1))

  return {
    currentIndex: 0,
    isPlaying: false,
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
  }
})
