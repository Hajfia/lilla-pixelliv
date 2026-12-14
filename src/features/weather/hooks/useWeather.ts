import { useEffect } from "react"
import { useWeatherStore } from "../store/weatherStore"

const HALF_HOUR = 30 * 60_000

export const useWeather = () => {
  const weather = useWeatherStore((state) => state.weather)
  const updateWeather = useWeatherStore((state) => state.updateWeather)

  useEffect(() => {
    updateWeather()
    const intervalId = window.setInterval(updateWeather, HALF_HOUR)
    return () => window.clearInterval(intervalId)
  }, [updateWeather])

  return weather
}
