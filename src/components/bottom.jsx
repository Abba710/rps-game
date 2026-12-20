import { useState } from "react";

export function MoveSelection({ moves }) {
  return (
    <div className="flex justify-center gap-2">
      <div className="flex max-w-[20%] overflow-hidden gap-2">
        {moves.map((m) => (
          <sakuga-button key={m}>{m}</sakuga-button>
        ))}
      </div>
    </div>
  );
}
