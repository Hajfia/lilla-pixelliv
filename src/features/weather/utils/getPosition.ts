import { WEATHER_MAX_AGE_MS, type Coordinates } from "../api/openMeteo"

const MALMO: Coordinates = { latitude: 55.605, longitude: 13.003 }

export const getPosition = () =>
  new Promise<Coordinates>((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve(MALMO)
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      () => resolve(MALMO),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: WEATHER_MAX_AGE_MS },
    )
  })
