import midnightSun from "./assets/music/01-midnight-sun.m4a"
import blueMoon from "./assets/music/02-blue-moon.m4a"
import prettyUgly from "./assets/music/03-pretty-ugly.m4a"
import crush from "./assets/music/05-crush.m4a"
import coverImage from "./assets/images/cover.png"

export type Track = {
  id: string
  title: string
  src: string
}

export const tracks: Track[] = [
  { id: "midnight-sun", title: "Midnight Sun", src: midnightSun },
  { id: "blue-moon", title: "Blue Moon", src: blueMoon },
  { id: "pretty-ugly", title: "Pretty Ugly", src: prettyUgly },
  { id: "crush", title: "Crush", src: crush },
]

export const cover = coverImage
