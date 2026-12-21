import { SakugaButton } from "@/components/sakuga/vfxbutton";
import type { Dispatch, SetStateAction } from "react";
import { useRef, useState } from "react";
type MoveSelectionProps = {
  moves: string[];
  onSelectMove?: (move: string) => void;
  onPast?: () => void;
  onNext?: () => void;
  canGoPast?: boolean;
  canGoNext?: boolean;
};

type handleMove = {
  offset: number;
  setOffset: Dispatch<SetStateAction<number>>;
  n: number;
};

export function MoveSelection({
  moves,
  onSelectMove,
  onPast,
  onNext,
  canGoPast = true,
  canGoNext = true,
}: MoveSelectionProps) {
  const [offset, setOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const totalWidth = moves.reduce(
    (sum, word) => sum + word.length * 15 + 45,
    0,
  );
  const containerWidth = containerRef.current?.clientWidth ?? 0;
  const maxOffset = totalWidth - containerWidth;
  return (
    <footer
      aria-label="Move selection dock"
      className="flex w-full overflow-hidden items-center justify-center gap-3 sm:gap-4 px-6 sm:px-12 lg:px-20 py-5 select-none"
    >
      <SakugaButton
        onClick={() => {
          // Navigate to previous moves page
          setOffset(Math.max(offset - 100, 0));
        }}
        variant="secondary"
        className="shrink-0"
        aria-label="Previous moves"
      >
        Past
      </SakugaButton>

      <div
        ref={containerRef}
        className="overflow-hidden max-w-full sm:max-w-2xl sk-border"
      >
        <div
          role="group"
          aria-label="Available moves"
          className="flex items-center gap-2.5 max-w-full sm:max-w-2xl px-4 py-3  text-[var(--sk-ink)] shadow-[var(--sk-btn-sh)]"
          style={{ transform: `translateX(-${offset}px` }}
        >
          {moves.map((move) => (
            <SakugaButton
              key={move}
              onClick={() => {
                // Trigger selected player move
                onSelectMove?.(move);
              }}
              className="shrink-0"
            >
              {move}
            </SakugaButton>
          ))}
        </div>
      </div>
      <SakugaButton
        onClick={() => {
          // Navigate to next moves page
          setOffset(Math.min(offset + 100, maxOffset));
        }}
        variant="secondary"
        disabled={!canGoNext}
        className="shrink-0"
        aria-label="Next moves"
      >
        Next
      </SakugaButton>
    </footer>
  );
}
