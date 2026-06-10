export function heroImageFilename(heroName: string): string {
  return `${heroName.toLowerCase().replace(/\s+/g, "")}.png`;
}

export function heroImagePath(heroName: string): string {
  return `/heroes/${heroImageFilename(heroName)}`;
}
