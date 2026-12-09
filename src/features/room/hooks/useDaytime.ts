import { useNow } from "./useNow"

const SUNRISE_HOUR = 7
const SUNSET_HOUR = 17

export const useDaytime = () => {
  const hours = useNow().getHours()
  return hours >= SUNRISE_HOUR && hours < SUNSET_HOUR
}
