export function roundCents(value) {
  return Math.ceil(value)
}

export function formatTotal(cents) {
  return `INR ${(cents / 100).toFixed(2)}`
}

export function deposit(total) {
  return roundCents(total * 0.3)
}
