import CrossFadeObject from "../../room/components/CrossFadeObject"
import RoomObject from "../../room/components/RoomObject"
import type { Weather } from "../api/openMeteo"
import cloudsDay from "../assets/images/clouds-day.png"
import cloudsNight from "../assets/images/clouds-night.png"
import rain from "../assets/images/rain.png"
import snow from "../assets/images/snow.png"

const GLASS_OFFSET_X = 17
const GLASS_OFFSET_Y = 12
const GLASS_WIDTH = 64

type WeatherLayerProps = {
  weather: Weather
  isDaytime: boolean
  windowX: number
  windowY: number
}

const WeatherLayer = ({ weather, isDaytime, windowX, windowY }: WeatherLayerProps) => {
  if (weather === "clear") return null

  const x = windowX + GLASS_OFFSET_X
  const y = windowY + GLASS_OFFSET_Y

  return (
    <>
      <CrossFadeObject
        src={cloudsDay}
        fadeSrc={cloudsNight}
        faded={!isDaytime}
        alt="Moln utanför fönstret"
        x={x}
        y={y}
        width={GLASS_WIDTH}
      />
      {weather === "rain" && (
        <RoomObject src={rain} alt="Regn utanför fönstret" x={x} y={y} width={GLASS_WIDTH} frames={16} duration={800} />
      )}
      {weather === "snow" && (
        <RoomObject src={snow} alt="Snö utanför fönstret" x={x} y={y} width={GLASS_WIDTH} frames={40} duration={5000} />
      )}
    </>
  )
}

export default WeatherLayer
