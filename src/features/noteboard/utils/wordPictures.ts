import bowlFull from "../../pet/assets/images/bowl-full.png"
import catFront from "../../pet/assets/images/cat-front.png"
import chickFront from "../../pet/assets/images/chick-front.png"
import books from "../../room/assets/images/books.png"
import vaseLilies from "../../room/assets/images/vase-lilies.png"
import fishbowl from "../../room/assets/images/fishbowl.png"
import tableLampOn from "../../room/assets/images/table-lamp-on.png"
import sofa from "../../room/assets/images/sofa.png"
import deskRug from "../../room/assets/images/desk-rug.png"
import computerOn from "../../room/assets/images/computer-on.png"
import clockTenPastTen from "../assets/images/clock-ten-past-ten.png"
import mirror from "../../room/assets/images/mirror.png"
import type { Word } from "./words"

export type WordPicture = {
  src: string
  width: number
  frames?: number
  duration?: number
}

export const WORD_PICTURES: Record<Word, WordPicture> = {
  mat: { src: bowlFull, width: 52 },
  bok: { src: books, width: 50 },
  vas: { src: vaseLilies, width: 32 },
  katt: { src: catFront, width: 50 },
  fisk: { src: fishbowl, width: 60, frames: 24, duration: 3000 },
  lampa: { src: tableLampOn, width: 36 },
  soffa: { src: sofa, width: 125 },
  matta: { src: deskRug, width: 114 },
  dator: { src: computerOn, width: 41 },
  klocka: { src: clockTenPastTen, width: 35 },
  spegel: { src: mirror, width: 30 },
  kyckling: { src: chickFront, width: 50 },
}
