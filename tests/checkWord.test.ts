import assert from "node:assert/strict"
import { test } from "node:test"
import { checkWord, normalizeWord } from "../src/features/noteboard/utils/checkWord.ts"
import { WORDS } from "../src/features/noteboard/utils/words.ts"

test("the same word is right", () => {
  assert.equal(checkWord("katt", "katt"), true)
})

test("capital letters count as right", () => {
  assert.equal(checkWord("katt", "KATT"), true)
  assert.equal(checkWord("katt", "Katt"), true)
})

test("spaces before and after are ignored", () => {
  assert.equal(checkWord("katt", "  katt "), true)
})

test("a misspelled word is wrong", () => {
  assert.equal(checkWord("katt", "kat"), false)
  assert.equal(checkWord("katt", "kattt"), false)
})

test("an empty answer is wrong", () => {
  assert.equal(checkWord("katt", ""), false)
  assert.equal(checkWord("katt", "   "), false)
})

test("the word list is lowercase and trimmed", () => {
  for (const word of WORDS) assert.equal(normalizeWord(word), word)
})

test("the word list gets longer, never shorter", () => {
  for (let i = 1; i < WORDS.length; i++) assert.ok(WORDS[i].length >= WORDS[i - 1].length, WORDS[i])
})

test("the word list has no å, ä or ö yet", () => {
  for (const word of WORDS) assert.doesNotMatch(word, /[åäö]/)
})
