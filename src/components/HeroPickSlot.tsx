import { isValidHeroEntry } from "@/lib/heroes";
import { HeroAvatar } from "./HeroAvatar";

interface HeroPickSlotProps {
  entry: string;
  size?: number;
}

export function HeroPickSlot({ entry, size = 22 }: HeroPickSlotProps) {
  if (!isValidHeroEntry(entry)) {
    return (
      <div
        className="shrink-0 rounded-lg border border-dashed border-white/15 bg-white/5"
        style={{ width: size, height: size }}
        aria-hidden
      />
    );
  }

  return <HeroAvatar hero={entry} size={size} />;
}
