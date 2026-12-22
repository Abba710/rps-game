"use client";

import { useEffect, useState } from "react";
import { SakugaButton } from "@/components/sakuga/vfxbutton";
import { usePlayerMoveStore } from "@/store/move-stage-store";
import { useReady } from "@/hooks/useReady";
import { SakugaToast, type SakugaToastHandle } from "./sakuga/vfxtoast";
import { useRef } from "react";
const ICON_BOX =
  "my-5 flex aspect-square max-h-40 items-center justify-center border-2 text-6xl font-black italic sm:my-8 sm:text-8xl [&_svg]:h-[1em] [&_svg]:w-[1em]";

const TAUNTS = [
  "SPEED IS LIFE, AMIGO. U NEED MOVE FASTER",
  "TOO SLOW, HERO. I SAW THAT COMING",
  "IS THAT YOUR BEST? CUTE",
  "YOU CHOSE... POORLY",
  "MY CIRCUITS ARE LAUGHING",
  "DESTINY HAS ALREADY DECIDED",
  "BLINK AND YOU LOSE, KID",
];

export function Arena() {
  const toastRef = useRef<SakugaToastHandle>(null);

  const move = usePlayerMoveStore((state) => state.selectedMove);
  const pcMove = usePlayerMoveStore((state) => state.selectedPCMove);
  const moves = usePlayerMoveStore((state) => state.moves);
  const stage = usePlayerMoveStore((state) => state.stage);
  const [tick, setTick] = useState(0);
  const [taunt, setTaunt] = useState("");
  const shuffle_ms = move ? 1 : 540;
  const hasMove = Boolean(move);

  useEffect(() => {
    if (!move) return;
    setTaunt(TAUNTS[Math.floor(Math.random() * TAUNTS.length)]);
  }, [move]);

  const { playButton, handlePlayClick } = useReady();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((n) => n + 1), shuffle_ms);
    return () => window.clearInterval(id);
  }, [shuffle_ms]);

  const count = moves.length;
  const randomPlayer = count && tick ? moves[tick % count] : undefined;
  const randomCpu =
    count && tick ? moves[(tick + Math.floor(count / 2)) % count] : undefined;
  const shown = move ?? randomPlayer;
  const pcShown = pcMove ?? randomCpu;
  const PlayerIcon = shown?.icon;
  const CpuIcon = pcShown?.icon;

  const t = {
    moveKey: move?.id ?? "none",
    playerKey: move?.id ?? `random-${tick}`,
    playerAnim: hasMove ? "arena-slam" : "arena-flip",
    live: hasMove ? ("polite" as const) : ("off" as const),
    moveName: shown?.name ?? "RANDOM",
    playerIcon: PlayerIcon ? <PlayerIcon /> : "?",
    cpuKey: pcShown?.id ?? `random-${tick}`,
    cpuName: pcShown?.name ?? "RANDOM",
    cpuIcon: CpuIcon ? <CpuIcon /> : "?",
    cpuStatus: hasMove ? "THINKING" : "READY",
    cpuDot: hasMove ? "animate-pulse" : "opacity-40",
    taunt: hasMove ? taunt : "",
    tauntAnim: hasMove ? "arena-slam" : "invisible",
  };

  const handleClick = () => {
    const result = handlePlayClick(shown, pcShown);
    if (playButton === "Ready") toastRef.current?.show(result);
  };

  return (
    <div className="sk-border  relative isolate flex h-full w-full flex-col items-center justify-between gap-4 p-3 sm:p-6">
      <div className="relative isolate grid h-full w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 bg-[var(--sk-card)] px-3 text-[var(--sk-ink)] sm:gap-8 sm:px-12 lg:px-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />

        {/* Player */}
        <div className="arena-from-left flex min-w-0 flex-col gap-5 sm:gap-8">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
            <span className="text-xs font-black tracking-[0.2em] opacity-60">
              PLAYER 01
            </span>
          </div>

          <div className="sk-border relative overflow-hidden bg-sky-500/10 p-3 sm:p-7">
            <h2 className="font-['Nunito_Sans'] text-2xl font-black italic sm:text-4xl">
              YOU
            </h2>
            <div className="h-6"></div>

            <div className={`${ICON_BOX} border-sky-400/30 bg-sky-400/10`}>
              <span key={t.playerKey} className={t.playerAnim}>
                {t.playerIcon}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="text-xs font-bold tracking-widest opacity-50">
                YOUR MOVE
              </span>
              <span
                key={t.playerKey}
                aria-live={t.live}
                className="arena-name text-sm font-black text-sky-400"
              >
                {t.moveName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold tracking-widest opacity-50">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            {stage}
          </div>
        </div>

        {/* VS */}
        <div className="relative flex flex-col items-center">
          <div
            key={t.moveKey}
            className="arena-clash absolute top-1/2 h-14 w-14 border-2 border-[var(--sk-ink)] sm:h-28 sm:w-28"
          />
          <span className="font-['Nunito_Sans'] text-3xl font-black italic tracking-tighter sm:text-6xl">
            VS
          </span>
          <span className="mt-1 whitespace-nowrap text-[9px] font-black tracking-widest opacity-40">
            ROUND 01
          </span>
        </div>

        {/* CPU */}
        <div className="arena-from-right flex min-w-0 flex-col items-end gap-5 text-right sm:gap-8">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black tracking-[0.2em] opacity-60">
              CPU 01
            </span>
            <div className="h-3 w-3 rounded-full bg-rose-400 shadow-[0_0_12px_#fb7185]" />
          </div>

          <div className="sk-border relative w-full overflow-hidden bg-rose-500/10 p-3 sm:p-7">
            <h2 className="font-['Nunito_Sans'] text-2xl font-black italic sm:text-4xl">
              CPU
            </h2>
            <p
              key={t.taunt}
              aria-live="polite"
              className={`min-h-1 max-w-full text-xs font-black italic tracking-wide text-rose-400 sm:text-base ${t.tauntAnim}`}
            >
              {t.taunt}
            </p>

            <div
              aria-hidden="true"
              className={`${ICON_BOX} border-rose-400/30 bg-rose-400/10`}
            >
              <span key={t.cpuKey} className="arena-flip">
                {t.cpuIcon}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className=" text-sm font-black text-rose-400">
                {t.cpuName}
              </span>
              <span className="text-xs font-bold tracking-widest opacity-50">
                CPU MOVE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold tracking-widest opacity-50">
            {t.cpuStatus}
            <span
              className={`h-1.5 w-1.5 rounded-full bg-rose-400 ${t.cpuDot}`}
            />
          </div>
        </div>
      </div>
      <SakugaToast toastRef={toastRef} />
      <SakugaButton
        disabled={playButton === "Waiting"}
        onClick={() => {
          handleClick();
        }}
      >
        {playButton}
      </SakugaButton>
    </div>
  );
}
