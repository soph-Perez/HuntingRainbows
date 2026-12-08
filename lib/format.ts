// "14850" -> "14,850 G"
import type { Hunter } from "./types";

export function formatG(amount: number) {
  return `${amount.toLocaleString("en-US")} G`;
}

// Guild class is worked out from approved hunts (not stored in the database)
export function getGuildClass(hunts: number): Hunter["guildClass"] {
  if (hunts >= 30) return "S-Class";
  if (hunts >= 20) return "A-Class";
  if (hunts >= 10) return "B-Class";
  return "C-Class";
}