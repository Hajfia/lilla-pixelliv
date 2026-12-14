import { usePetAnnouncement } from "../hooks/usePetAnnouncement"
import "../assets/scss/PetAnnouncer.scss"

const PetAnnouncer = () => {
  const { id, text } = usePetAnnouncement()

  return (
    <p className="pet-announcer" aria-live="polite">
      <span key={id}>{text}</span>
    </p>
  )
}

export default PetAnnouncer
