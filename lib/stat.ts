/** Splits a display stat like "10+", "8.6" or "2" into an animatable number and its suffix. */
export function parseStat(raw: string): { value: number; decimals: number; prefix: string; suffix: string } | null {
  const m = raw.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  return { prefix: m[1], value: Number(m[2]), decimals: m[2].split(".")[1]?.length ?? 0, suffix: m[3] };
}
