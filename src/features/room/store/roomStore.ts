import { create } from "zustand"

type RoomState = {
  lightsOn: boolean
  computerOn: boolean
  sideLampOn: boolean
  lavaLampOn: boolean
  fishFed: boolean
  floorLampOn: boolean
  floorLampLevel: number
  partyOn: boolean
  toggleLights: () => void
  toggleComputer: () => void
  toggleSideLamp: () => void
  toggleLavaLamp: () => void
  feedFish: () => void
  toggleFloorLamp: () => void
  adjustFloorLamp: () => void
  toggleParty: () => void
}

export const FLOOR_LAMP_LEVELS = 3

const FEEDING_TIME = 6000
let feedingTimer: ReturnType<typeof setTimeout> | undefined

export const useRoomStore = create<RoomState>()((set) => ({
  lightsOn: true,
  computerOn: false,
  sideLampOn: false,
  lavaLampOn: false,
  fishFed: false,
  floorLampOn: false,
  floorLampLevel: 1,
  partyOn: false,
  toggleLights: () => set((state) => ({ lightsOn: !state.lightsOn })),
  toggleComputer: () => set((state) => ({ computerOn: !state.computerOn })),
  toggleSideLamp: () => set((state) => ({ sideLampOn: !state.sideLampOn })),
  toggleLavaLamp: () => set((state) => ({ lavaLampOn: !state.lavaLampOn })),
  feedFish: () => {
    clearTimeout(feedingTimer)
    set({ fishFed: true })
    feedingTimer = setTimeout(() => set({ fishFed: false }), FEEDING_TIME)
  },
  toggleFloorLamp: () => set((state) => ({ floorLampOn: !state.floorLampOn })),
  adjustFloorLamp: () => set((state) => ({ floorLampLevel: (state.floorLampLevel + 1) % FLOOR_LAMP_LEVELS })),
  toggleParty: () => set((state) => (state.partyOn ? { partyOn: false } : { partyOn: true, lightsOn: false })),
}))
