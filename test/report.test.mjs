import test from "node:test"
import assert from "node:assert/strict"
import { deposit, formatTotal, roundCents } from "../src/report.mjs"

test("rounds up to the next cent", () => {
  assert.equal(roundCents(3000.4), 3001)
})

test("formats totals", () => {
  assert.equal(formatTotal(123450), "INR 1234.50")
})

test("deposit is 30 percent of the total, rounded up", () => {
  assert.equal(deposit(10001), 3001)
})