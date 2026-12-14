import { useEffect } from "react"
import { FIREBASE_DB_URL } from "../../../shared/utils/firebase"
import { usePetStore } from "../store/petStore"
import { usePetChoiceStore, type PetType } from "../store/petChoiceStore"

const PET_URL = `${FIREBASE_DB_URL}/pet.json`

const sendOutside = async (outside: boolean, petType: PetType, keepalive = false) => {
    try {
        const response =await fetch(PET_URL, {
        method: "PUT",
        body: JSON.stringify({ outside, petType, updatedAt: { ".sv": "timestamp" } }),
        keepalive,
    })
    if (!response.ok) console.warn("pet-signal nekad", response.status)

    } catch (error) {
        console.warn("pet-signal kunde inte skickas", error)

    }
}

export const usePetOutsideSync = () => {
    const outside = usePetStore((state) => state.activity === "out")
    const petType = usePetChoiceStore((state) => state.petType)

    useEffect(() => {
        sendOutside(outside, petType)
    }, [outside, petType])

    useEffect(() => {
    const goHome = () => sendOutside(false, usePetChoiceStore.getState().petType, true)
    window.addEventListener("pagehide", goHome)
    return () => window.removeEventListener("pagehide", goHome)
}, [])

}