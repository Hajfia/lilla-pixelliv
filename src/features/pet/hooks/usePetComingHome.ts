import { useEffect } from "react"
import { usePetStore } from "../store/petStore"

const PET_BOARD_URL = `${import.meta.env.VITE_FIREBASE_DB_URL}/petBoard.json`
const CHECK_MS = 1000
const MAX_WAIT_MS = 20000

type PetBoard = { onScreen?: boolean } | null

const isOnBoard = async () => {
    try {
        const response = await fetch(PET_BOARD_URL)
        if (!response.ok) return false
        const board = (await response.json()) as PetBoard
        return board?.onScreen === true
    } catch (error) {
        console.warn("petBoard kunde inte läsas", error)
        return false
    }
}

export const usePetComingHome = () => {
    const comingHome = usePetStore((state) => state.activity === "comingHome")

    useEffect(() => {
        if (!comingHome) return
        const startedAt = Date.now()

        const check = async () => {
            const onBoard = await isOnBoard()
            const waitedTooLong = Date.now() - startedAt >= MAX_WAIT_MS
            if (!onBoard || waitedTooLong) usePetStore.getState().arriveHome()
        }

        const id = setInterval(check, CHECK_MS)
        return () => clearInterval(id)
    }, [comingHome])
}