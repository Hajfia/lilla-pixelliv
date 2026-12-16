import { useEffect, useState } from "react"
import { FIREBASE_DB_URL } from "../../../shared/utils/firebase"

const BOARD_STATUS_URL = `${FIREBASE_DB_URL}/board-status.json`
const CHECK_MS = 10000
const ONLINE_WITHIN_MS = 75000

type BoardStatus = { lastSeen?: number } | null

const fetchOnline = async () => {
  try {
    const response = await fetch(BOARD_STATUS_URL)
    if (!response.ok) return false
    const status = (await response.json()) as BoardStatus
    if (typeof status?.lastSeen !== "number") return false
    return Date.now() - status.lastSeen < ONLINE_WITHIN_MS
  } catch (error) {
    console.warn("board-status kunde inte läsas", error)
    return false
  }
}

export const useBoardOnline = () => {
  const [online, setOnline] = useState(false)

  useEffect(() => {
    let stopped = false

    const check = async () => {
      const isOnline = await fetchOnline()
      if (!stopped) setOnline(isOnline)
    }

    void check()
    const timer = window.setInterval(check, CHECK_MS)
    return () => {
      stopped = true
      window.clearInterval(timer)
    }
  }, [])

  return online
}
