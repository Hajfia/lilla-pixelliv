import { useEffect } from "react"
import { FIREBASE_DB_URL } from "../../../shared/utils/firebase"
import { usePetStore } from "../store/petStore"

const PET_BOARD_URL = `${FIREBASE_DB_URL}/petBoard.json`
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
        let timer = 0
        let stopped = false

        const check = async () => {
            const onBoard = await isOnBoard()
            if (stopped) return
            const waitedTooLong = Date.now() - startedAt >= MAX_WAIT_MS
            if (!onBoard || waitedTooLong) usePetStore.getState().arriveHome()
            else timer = window.setTimeout(check, CHECK_MS)
        }

        timer = window.setTimeout(check, CHECK_MS)
        return () => {
            stopped = true
            window.clearTimeout(timer)
        }
    }, [comingHome])
}