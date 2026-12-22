import type { MoveType } from "@/types/gameTypes";

interface DetermineResultInterface {
  playerMove: MoveType;
  pcMove: MoveType;
  moves: MoveType[];
}

export function determineResult({
  playerMove,
  pcMove,
  moves,
}: DetermineResultInterface) {
  const a = moves.indexOf(playerMove);
  const b = moves.indexOf(pcMove);
  if (a === 0 && b === -1) return "PC WINS";
}
