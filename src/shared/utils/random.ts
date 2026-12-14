export const randomBetween = (min: number, max: number) => min + Math.random() * (max - min)

export const randomIndex = (length: number) => Math.floor(Math.random() * length)

export const coinFlip = () => Math.random() < 0.5
