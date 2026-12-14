import assert from "node:assert/strict"
import { test } from "node:test"
import { spokenTime } from "../src/features/mp3/utils/spokenTime.ts"

test("short times are said in seconds", () => {
  assert.equal(spokenTime(11.4), "11 sekunder")
  assert.equal(spokenTime(1), "1 sekund")
})

test("longer times are said in minutes and seconds", () => {
  assert.equal(spokenTime(90), "1 minut och 30 sekunder")
  assert.equal(spokenTime(185), "3 minuter och 5 sekunder")
})
