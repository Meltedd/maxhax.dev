// Each digit flips at its own pace, every 80 to 140px of scrolling
export function binaryDigit(index: number, scroll: number): string {
  const pace = 80 + ((index * 37) % 60)
  const start = index * index * 0.618
  return String(Math.floor(start + scroll / pace) % 2)
}
