const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`

export const spokenTime = (totalSeconds: number) => {
  const rounded = Math.round(totalSeconds)
  const minutes = Math.floor(rounded / 60)
  const seconds = rounded % 60
  const secondText = plural(seconds, "sekund", "sekunder")
  if (minutes === 0) return secondText
  return `${plural(minutes, "minut", "minuter")} och ${secondText}`
}
