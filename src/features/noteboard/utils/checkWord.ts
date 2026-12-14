export const normalizeWord = (word: string) => word.trim().toLowerCase()

export const checkWord = (target: string, typed: string) => normalizeWord(typed) === normalizeWord(target)
