export const WORDS = [
  "mat",
  "bok",
  "vas",
  "katt",
  "fisk",
  "lampa",
  "soffa",
  "matta",
  "dator",
  "klocka",
  "spegel",
  "kyckling",
] as const

export type Word = (typeof WORDS)[number]
