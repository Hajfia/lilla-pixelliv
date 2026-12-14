import { create } from "zustand"
import { fetchAlbumTracks, type Track } from "../api/itunes"

const audio = new Audio()

type TrackStatus = "idle" | "loading" | "ready" | "error"

type Mp3State = {
  tracks: Track[]
  status: TrackStatus
  currentIndex: number
  isPlaying: boolean
  progress: number
  duration: number
  loadTracks: () => Promise<void>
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
    const { tracks } = get()
    if (tracks.length === 0) return
    const wrapped = (index + tracks.length) % tracks.length
    audio.src = tracks[wrapped].src
    set({ currentIndex: wrapped, progress: 0 })
    if (get().isPlaying) play()
  }

  audio.volume = 0.7
  audio.addEventListener("ended", () => goTo(get().currentIndex + 1))
  audio.addEventListener("timeupdate", () => {
    set({ progress: audio.currentTime / audio.duration || 0 })
  })
  audio.addEventListener("durationchange", () => {
    set({ duration: audio.duration || 0 })
  })

  return {
    tracks: [],
    status: "idle",
    currentIndex: 0,
    isPlaying: false,
    progress: 0,
    duration: 0,
    loadTracks: async () => {
      const { status } = get()
      if (status === "loading" || status === "ready") return
      set({ status: "loading" })
      try {
        const tracks = await fetchAlbumTracks()
        if (tracks.length === 0) throw new Error("Inga låtar hittades")
        audio.src = tracks[0].src
        set({ tracks, status: "ready", currentIndex: 0, progress: 0 })
      } catch {
        set({ status: "error" })
      }
    },
    toggle: () => {
      if (get().status !== "ready") return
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
