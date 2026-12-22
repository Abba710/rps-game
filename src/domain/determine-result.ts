type MoveData = {
  player: { move_index: number };
  pc: { move_index: number };
  moves_lenght: number;
};

export function determineResult(moveData: MoveData) {
  const { player, pc, moves_lenght } = moveData;
  const pi = player.move_index;
  const pci = pc.move_index;
  const ml = moves_lenght;

  if (pi === -1 || pci === -1) return;
  if (pi === pci) return "Draw";

  return (pi + 1) % ml === pci ? "CPU Wins" : "Player Wins";
}
