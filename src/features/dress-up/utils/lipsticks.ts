import tubeNatural from "../assets/images/lipstick/tube-natural.png"
import tubeRed from "../assets/images/lipstick/tube-red.png"
import tubePink from "../assets/images/lipstick/tube-pink.png"
import tubeBerry from "../assets/images/lipstick/tube-berry.png"
import tubeCoral from "../assets/images/lipstick/tube-coral.png"
import lipsRed from "../assets/images/lipstick/lips-red.png"
import lipsPink from "../assets/images/lipstick/lips-pink.png"
import lipsBerry from "../assets/images/lipstick/lips-berry.png"
import lipsCoral from "../assets/images/lipstick/lips-coral.png"

export type Lipstick = {
  label: string
  tube: string
  lips: string | null
}

export const LIPSTICKS: Lipstick[] = [
  { label: "inget läppstift", tube: tubeNatural, lips: null },
  { label: "rött läppstift", tube: tubeRed, lips: lipsRed },
  { label: "rosa läppstift", tube: tubePink, lips: lipsPink },
  { label: "bärfärgat läppstift", tube: tubeBerry, lips: lipsBerry },
  { label: "korallfärgat läppstift", tube: tubeCoral, lips: lipsCoral },
]

export const LIPSTICK_SPOT = { x: 300.5, y: 89.3, width: 6 }
