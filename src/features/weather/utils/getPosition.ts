import type { Coordinates } from "../api/openMeteo"

const MALMO: Coordinates = { latitude: 55.605, longitude: 13.003 }

const HALF_HOUR = 30 * 60_000

export const getPosition = () =>
  new Promise<Coordinates>((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve(MALMO)
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      () => resolve(MALMO),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: HALF_HOUR },
    )
  })
