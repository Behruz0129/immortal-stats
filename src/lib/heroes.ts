export function isValidHeroEntry(value: string): boolean {
  const trimmed = value.trim();
  return trimmed !== "" && trimmed !== "-";
}

export function filterHeroEntries(entries: string[]): string[] {
  return entries.filter(isValidHeroEntry);
}
