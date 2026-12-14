const FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

export const WEATHER_MAX_AGE_MS = 30 * 60_000

export type Weather = "clear" | "clouds" | "rain" | "snow"

export type Coordinates = {
  latitude: number
  longitude: number
}

const CLOUD_CODES = [2, 3, 45, 48, 51, 53]
const SNOW_CODES = [71, 73, 75, 77, 85, 86]

const weatherFromCode = (code: number): Weather => {
  if (code <= 1) return "clear"
  if (CLOUD_CODES.includes(code)) return "clouds"
  if (SNOW_CODES.includes(code)) return "snow"
  return "rain"
}

export const fetchWeather = async ({ latitude, longitude }: Coordinates): Promise<Weather> => {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "weather_code",
  })

  const response = await fetch(`${FORECAST_URL}?${params}`)
  if (!response.ok) throw new Error(`Open-Meteo svarade ${response.status}`)

  const data: { current: { weather_code: number } } = await response.json()

  return weatherFromCode(data.current.weather_code)
}
