import { create } from "zustand"
import { fetchWeather, type Weather } from "../api/openMeteo"
import { getPosition } from "../utils/getPosition"

type WeatherState = {
  weather: Weather
  updateWeather: () => Promise<void>
}

export const useWeatherStore = create<WeatherState>()((set) => ({
  weather: "clear",
  updateWeather: async () => {
    try {
      const position = await getPosition()
      set({ weather: await fetchWeather(position) })
    } catch {
      set({ weather: "clear" })
    }
  },
}))
