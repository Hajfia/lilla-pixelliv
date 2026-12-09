import { getSeason } from "../utils/season"
import { useNow } from "./useNow"

export const useSeason = () => getSeason(useNow())
