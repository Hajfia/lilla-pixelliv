import assert from "node:assert/strict"
import { beforeEach, test } from "node:test"
import { LANES, usePetStore } from "../src/features/pet/store/petStore.ts"

const initial = usePetStore.getState()

beforeEach(() => usePetStore.setState(initial, true))

test("dropped pet lands on the first lane below it", () => {
  const { pickUp, moveHeld, drop } = usePetStore.getState()
  pickUp()
  moveHeld(300, LANES[0] + 10)
  drop()
  const { lane, activity } = usePetStore.getState()
  assert.equal(lane, 1)
  assert.equal(activity, "fall")
})

test("dropped pet at the very bottom lands on the last lane", () => {
  const { pickUp, moveHeld, drop } = usePetStore.getState()
  pickUp()
  moveHeld(300, 360)
  drop()
  assert.equal(usePetStore.getState().lane, LANES.length - 1)
})

test("pet outside ignores basket, bowl and sofa", () => {
  usePetStore.setState({ activity: "out", bowl: "full" })
  const { toggleSleep, goEat, toggleRead } = usePetStore.getState()
  toggleSleep()
  goEat()
  toggleRead()
  const { activity, destination } = usePetStore.getState()
  assert.equal(activity, "out")
  assert.equal(destination, null)
})

test("idle pet starts heading to the basket", () => {
  usePetStore.getState().toggleSleep()
  const { destination, activity } = usePetStore.getState()
  assert.equal(destination, "basket")
  assert.notEqual(activity, "idle")
})

test("second click on the basket cancels the trip", () => {
  const { toggleSleep } = usePetStore.getState()
  toggleSleep()
  toggleSleep()
  assert.equal(usePetStore.getState().destination, null)
})
