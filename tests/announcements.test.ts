import assert from "node:assert/strict"
import { test } from "node:test"
import { describeActivity, describeSadness } from "../src/features/pet/utils/announcements.ts"

test("going to sleep is announced with the pet's name", () => {
  assert.equal(describeActivity("walk", "sleep", "katten"), "Katten sover")
})

test("waking up is announced", () => {
  assert.equal(describeActivity("sleep", "idle", "kycklingen"), "Kycklingen vaknade")
})

test("coming back through the door is announced", () => {
  assert.equal(describeActivity("comingHome", "idle", "kycklingen"), "Kycklingen är hemma igen")
})

test("everyday movement stays quiet", () => {
  assert.equal(describeActivity("idle", "walk", "kycklingen"), null)
  assert.equal(describeActivity("held", "fall", "kycklingen"), null)
})

test("sadness names the lowest need", () => {
  assert.equal(describeSadness("walk", "katten"), "Katten är ledsen och behöver en promenad")
})
