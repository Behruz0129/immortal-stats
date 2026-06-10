"use client";

import Image from "next/image";
import { useState } from "react";
import { heroImagePath } from "@/lib/hero-image";

interface HeroAvatarProps {
  hero: string;
  size?: number;
  showName?: boolean;
  center?: boolean;
}

export function HeroAvatar({
  hero,
  size = 32,
  showName = false,
  center = false,
}: HeroAvatarProps) {
  const [error, setError] = useState(false);

  return (
    <div className={`flex items-center gap-1 ${center ? "justify-center" : ""}`}>
      <div
        className="relative shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/5 ring-1 ring-white/5"
        style={{ width: size, height: size }}
      >
        {!error ? (
          <Image
            src={heroImagePath(hero)}
            alt={hero}
            fill
            className="object-cover scale-150"
            onError={() => setError(true)}
            sizes={`${size}px`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[0.55rem] font-bold text-liqui-muted">
            {hero.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>
      {showName && <span className="font-medium">{hero}</span>}
    </div>
  );
}
