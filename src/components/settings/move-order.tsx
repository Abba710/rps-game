import type { MoveType } from "@/types/gameTypes";

export function MoveOrder({ moves }: { moves: MoveType[] }) {
  const rows = moves.map((move, index) => {
    const Icon = move.icon;
    return (
      <li key={move.id} className="sk-border flex items-center gap-3 px-3 py-2">
        <span className="w-5 text-xs font-black opacity-40">{index + 1}</span>
        <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-rose-400" />
        <span className="truncate text-sm font-black">{move.label}</span>
      </li>
    );
  });

  let content = <ol className="flex flex-col gap-2">{rows}</ol>;
  if (moves.length === 0) {
    content = <p className="text-sm opacity-60">No moves yet.</p>;
  }

  return content;
}
