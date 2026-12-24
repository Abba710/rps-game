type MoveData = {
  player: { move_index: number };
  pc: { move_index: number };
  moves_lenght: number;
};

export function determineResult(
  moveData: MoveData,
): "Draw" | "Player Wins" | "CPU Wins" | undefined {
  const { player, pc, moves_lenght: ml } = moveData;
  const pi = player.move_index;
  const pci = pc.move_index;

  if (!Number.isInteger(ml) || ml < 3 || ml % 2 === 0) return;

  if (
    !Number.isInteger(pi) ||
    !Number.isInteger(pci) ||
    pi < 0 ||
    pci < 0 ||
    pi >= ml ||
    pci >= ml
  ) {
    return;
  }

  if (pi === pci) return "Draw";

  const distance = (pi - pci + ml) % ml;
  const half = (ml - 1) / 2;

  return distance <= half ? "Player Wins" : "CPU Wins";
}
