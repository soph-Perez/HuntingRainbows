// "14850" -> "14,850 G"
export function formatG(amount: number) {
  return `${amount.toLocaleString("en-US")} G`;
}
