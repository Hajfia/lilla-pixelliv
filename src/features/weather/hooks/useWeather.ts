import { useEffect } from "react"
import { WEATHER_MAX_AGE_MS } from "../api/openMeteo"
import { useWeatherStore } from "../store/weatherStore"

export const useWeather = () => {
  const weather = useWeatherStore((state) => state.weather)
  const updateWeather = useWeatherStore((state) => state.updateWeather)

  useEffect(() => {
    updateWeather()
    const intervalId = window.setInterval(updateWeather, WEATHER_MAX_AGE_MS)
    return () => window.clearInterval(intervalId)
  }, [updateWeather])

  return weather
}
