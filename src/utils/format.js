// Turns 3500 into "KSh 3,500". Use it anywhere you show a price.
export function formatKsh(amount) {
  return `KSh ${amount.toLocaleString('en-KE')}`
}
