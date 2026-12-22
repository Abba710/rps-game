import type { LucideIcon } from "lucide-react/dist/lucide-react.suffixed.js";

export type MoveType = {
  id: string;
  name: string;
  icon: LucideIcon;
};

export type PlayButtonType = "Ready" | "Waiting" | "Play Again";
