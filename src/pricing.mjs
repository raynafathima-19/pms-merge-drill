import { roundCents } from "./report.mjs"

export function quote(rules, nights) {
  const subtotal = rules.baseRateCents * nights

  const discount = Math.round(
    (subtotal * (rules.loyaltyDiscountPercent ?? 0)) / 100
  )

  const taxable = subtotal - discount

  const nightlyTax = roundCents(
    (taxable / nights * rules.taxPercent) / 100
  )

  return taxable + nightlyTax * nights
}