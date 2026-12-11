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
  lightsBeforeParty: boolean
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

export const useRoomStore = create<RoomState>()((set, get) => ({
  lightsOn: true,
  computerOn: false,
  sideLampOn: false,
  lavaLampOn: false,
  fishFed: false,
  floorLampOn: false,
  floorLampLevel: 1,
  partyOn: false,
  lightsBeforeParty: true,
  toggleLights: () => set((state) => ({ lightsOn: !state.lightsOn })),
  toggleComputer: () => set((state) => ({ computerOn: !state.computerOn })),
  toggleSideLamp: () => set((state) => ({ sideLampOn: !state.sideLampOn })),
  toggleLavaLamp: () => set((state) => ({ lavaLampOn: !state.lavaLampOn })),
  feedFish: () => {
    if (get().fishFed) return
    set({ fishFed: true })
    setTimeout(() => set({ fishFed: false }), FEEDING_TIME)
  },
  toggleFloorLamp: () => set((state) => ({ floorLampOn: !state.floorLampOn })),
  adjustFloorLamp: () => set((state) => ({ floorLampLevel: (state.floorLampLevel + 1) % FLOOR_LAMP_LEVELS })),
  toggleParty: () =>
    set((state) =>
      state.partyOn
        ? { partyOn: false, lightsOn: state.lightsBeforeParty }
        : { partyOn: true, lightsBeforeParty: state.lightsOn, lightsOn: false },
    ),
}))
