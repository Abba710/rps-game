"use client";

import { SakugaButton } from "@/components/sakuga/vfxbutton";
import { usePlayerMoveStore } from "@/store/move-stage-store";
import { useEffect, useRef, useState } from "react";

const STEP = 100;

export function MoveSelection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [maxOffset, setMaxOffset] = useState(0);
  const moves = usePlayerMoveStore((state) => state.moves);
  const selectedMove = usePlayerMoveStore((state) => state.selectedMove);
  const selectMove = usePlayerMoveStore((state) => state.setMove);
  const stage = usePlayerMoveStore((state) => state.stage);
  const isLocked = stage === "READY";

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;
    const observer = new ResizeObserver(() => {
      const max = Math.max(track.offsetWidth - container.clientWidth, 0);
      setMaxOffset(max);
      setOffset((value) => Math.min(value, max));
    });
    observer.observe(container);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const items = moves.map((move) => {
    const isSelected = selectedMove?.id === move.id;
    return {
      move,
      isSelected,
      wrapClass: isSelected
        ? "arena-pick -translate-y-1"
        : selectedMove
          ? "opacity-60 hover:opacity-100"
          : "",
    };
  });

  return (
    <footer
      aria-label="Move selection dock"
      className="flex w-full select-none items-center justify-center gap-3 px-3 py-5 sm:gap-4 sm:px-12 lg:px-20"
    >
      <SakugaButton
        onClick={() => setOffset(Math.max(offset - STEP, 0))}
        disabled={offset <= 0}
        variant="secondary"
        className="shrink-0"
        aria-label="Previous moves"
      >
        Past
      </SakugaButton>

      <div
        ref={containerRef}
        className="sk-border min-w-0 max-w-full overflow-clip sm:max-w-2xl"
      >
        <div
          ref={trackRef}
          role="group"
          aria-label="Available moves"
          className="mx-auto flex w-max items-center gap-2.5 px-4 py-3 text-[var(--sk-ink)] transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${offset}px)` }}
        >
          {items.map(({ move, isSelected, wrapClass }) => (
            <div
              key={move.id}
              aria-current={isSelected}
              className={`shrink-0 transition-all duration-200 motion-reduce:transition-none ${wrapClass}`}
            >
              <SakugaButton
                disabled={isLocked}
                onClick={() => selectMove(move)}
              >
                {move.label}
              </SakugaButton>
            </div>
          ))}
        </div>
      </div>

      <SakugaButton
        onClick={() => setOffset(Math.min(offset + STEP, maxOffset))}
        disabled={offset >= maxOffset}
        variant="secondary"
        className="shrink-0"
        aria-label="Next moves"
      >
        Next
      </SakugaButton>
    </footer>
  );
}
