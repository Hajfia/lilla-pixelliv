import { useEffect, useState } from "react"

const getPixelScale = (width: number, height: number) => {
  const pixelRatio = window.devicePixelRatio || 1
  const fit = Math.min(window.innerWidth / width, window.innerHeight / height)
  return Math.floor(fit * pixelRatio) / pixelRatio
}

const getScale = (width: number, height: number) => Math.max(1, getPixelScale(width, height))

const getFramed = (width: number, height: number, border: number) =>
  getPixelScale(width + border * 2, height + border * 2) >= getScale(width, height)

export const useRoomScale = (width: number, height: number, border: number) => {
  const [scale, setScale] = useState(() => getScale(width, height))
  const [framed, setFramed] = useState(() => getFramed(width, height, border))

  useEffect(() => {
    const handleResize = () => {
      setScale(getScale(width, height))
      setFramed(getFramed(width, height, border))
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [width, height, border])

  return { scale, framed }
}
