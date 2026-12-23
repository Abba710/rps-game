import { ICONS as MOVE_ICONS } from "@/pages/settings-page";
import type { LucideIcon } from "lucide-react";
import type { MoveType } from "@/types/gameTypes";

export type MoveSnapshot = {
  id: string;
  label: string;
  icon: string | null;
};

const iconNames = new Map<LucideIcon, string>();

MOVE_ICONS.forEach((icon, index) => {
  iconNames.set(icon, String(index));
});

export function toMoveSnapshot(move: MoveType): MoveSnapshot {
  const icon = iconNames.get(move.icon);

  if (icon === undefined) {
    throw new Error(`Unknown Lucide icon: ${move.label}`);
  }

  return {
    id: move.id,
    label: move.label,
    icon,
  };
}

export function fromMoveSnapshot(move: MoveSnapshot): MoveType {
  if (move.icon === null) {
    throw new Error("Move icon cannot be null");
  }

  const index = Number(move.icon);

  if (!Number.isInteger(index) || index < 0 || index >= MOVE_ICONS.length) {
    throw new Error(`Unknown icon index: ${move.icon}`);
  }

  return {
    id: move.id,
    label: move.label,
    icon: MOVE_ICONS[index],
  };
}
