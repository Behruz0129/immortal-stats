import { readFileSync } from "fs";
import path from "path";
import type { Match } from "@/types/match";

export function getMatches(): Match[] {
  const filePath = path.join(process.cwd(), "data", "matches.json");
  const raw = readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as Match[];
}
