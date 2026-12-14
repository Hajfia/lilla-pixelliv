import { useState } from "react"
import "../assets/scss/RotateHint.scss"

const RotateHint = () => {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div className="rotate-hint">
      <p className="rotate-hint__text">Vänd på skärmen för att se hela rummet!</p>
      <button type="button" className="rotate-hint__button" onClick={() => setDismissed(true)}>
        Okej
      </button>
    </div>
  )
}

export default RotateHint
