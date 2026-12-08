import { useEffect } from "react"
import { usePetStore } from "../store/petStore"

const PET_URL = `${import.meta.env.VITE_FIREBASE_DB_URL}/pet.json`

const sendOutside = async (outside: boolean, keepalive = false) => {
    try {
        const response =await fetch(PET_URL, {
        method: "PUT",
        body: JSON.stringify({ outside, updatedAt: { ".sv": "timestamp" } }),
        keepalive,
    })
    if (!response.ok) console.warn("pet-signal nekad", response.status)

    } catch (error) {
        console.warn("pet-signal kunde inte skickas", error)

    }
}

export const usePetOutsideSync = () => {
    const outside = usePetStore((state) => state.activity === "out")

    useEffect(() => {
        sendOutside(outside)
    }, [outside])

    useEffect(() => {
    const goHome = () => sendOutside(false, true)
    window.addEventListener("pagehide", goHome)
    return () => window.removeEventListener("pagehide", goHome)
}, [])

}