import { useState } from "react"
import { usePetStore } from "../store/petStore"
import { selectIsSad, selectLowestNeed, useNeedsStore } from "../store/needsStore"
import { usePetChoiceStore } from "../store/petChoiceStore"
import { PET_SPRITES } from "../utils/petSprites"
import { describeActivity, describeSadness } from "../utils/announcements"

type Announcement = {
  id: number
  text: string
}

export const usePetAnnouncement = () => {
  const activity = usePetStore((state) => state.activity)
  const isSad = useNeedsStore(selectIsSad)
  const lowestNeed = useNeedsStore(selectLowestNeed)
  const pet = PET_SPRITES[usePetChoiceStore((state) => state.petType)].definite
  const [seen, setSeen] = useState({ activity, isSad })
  const [announcement, setAnnouncement] = useState<Announcement>({ id: 0, text: "" })

  if (seen.activity !== activity || seen.isSad !== isSad) {
    setSeen({ activity, isSad })
    const becameSad = isSad && !seen.isSad
    const text = becameSad
      ? describeSadness(lowestNeed, pet)
      : seen.activity !== activity
        ? describeActivity(seen.activity, activity, pet)
        : null
    if (text) setAnnouncement({ id: announcement.id + 1, text })
  }

  return announcement
}
