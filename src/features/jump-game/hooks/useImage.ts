import { useEffect, useState } from "react"

type Loaded = {
  src: string
  image: HTMLImageElement
}

export const useImage = (src: string) => {
  const [loaded, setLoaded] = useState<Loaded | null>(null)

  useEffect(() => {
    const image = new Image()
    image.onload = () => setLoaded({ src, image })
    image.src = src
    return () => {
      image.onload = null
    }
  }, [src])

  return loaded?.src === src ? loaded.image : null
}
