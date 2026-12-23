"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MoveType } from "@/types/gameTypes";
import type { ActiveRound } from "@/lib/game-api";
import type { RevealResponse } from "@/lib/game-api";

import { commitRound, revealRound } from "@/lib/game-api";

import { toMoveSnapshot, fromMoveSnapshot } from "@/lib/move-serialization";

import { verifyReveal } from "@/lib/commitment";
import { SakugaButton } from "@/components/sakuga/vfxbutton";
import { usePlayerMoveStore } from "@/store/move-stage-store";
import { useReady } from "@/hooks/useReady";
import { SakugaToast } from "./sakuga/vfxtoast";
import { FairnessPanel } from "./fairness-panel";
import { MoveSelection } from "./bottom";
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

function matchesRoundMoves(round: ActiveRound, moves: MoveType[]) {
  if (round.moves.length !== moves.length) return false;

  try {
    return moves.every((move, index) => {
      const snapshot = toMoveSnapshot(move);
      const committed = round.moves[index];

      return (
        committed &&
        committed.id === snapshot.id &&
        committed.label === snapshot.label &&
        committed.icon === snapshot.icon
      );
    });
  } catch {
    return false;
  }
}

export function Arena() {
  const [round, setRound] = useState<ActiveRound | null>(null);
  const [revealed, setRevealed] = useState<RevealResponse | null>(null);
  const [isCommitting, setIsCommitting] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [verification, setVerification] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const commitVersion = useRef(0);
  const revealVersion = useRef(0);
  const revealInFlight = useRef(false);

  const createRound = useCallback(async (currentMoves: MoveType[]) => {
    setRevealed(null);
    setVerification(null);
    const version = ++commitVersion.current;

    revealVersion.current++;

    setRound(null);
    setVerification(null);
    setError(null);
    setIsCommitting(true);

    try {
      const snapshots = currentMoves.map(toMoveSnapshot);
      const newRound = await commitRound(snapshots);

      if (version === commitVersion.current) {
        setRound(newRound);
      }
    } catch (err) {
      if (version === commitVersion.current) {
        setError(err instanceof Error ? err.message : "Commit failed");
      }
    } finally {
      if (version === commitVersion.current) {
        setIsCommitting(false);
      }
    }
  }, []);

  const toastRef = useRef(null);

  const move = usePlayerMoveStore((state) => state.selectedMove);
  const pcMove = usePlayerMoveStore((state) => state.selectedPCMove);
  const moves = usePlayerMoveStore((state) => state.moves);
  const stage = usePlayerMoveStore((state) => state.stage);
  const { playButton, handlePlayClick, resetRound } = useReady();
  const [tick, setTick] = useState(0);
  const [taunt, setTaunt] = useState("");
  const hasMove = Boolean(move);
  const shuffleMs = move ? 1 : 540;

  useEffect(() => {
    if (
      pcMove ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setTick((n) => n + 1);
    }, shuffleMs);

    return () => window.clearInterval(id);
  }, [shuffleMs, pcMove]);

  useEffect(() => {
    resetRound();

    if (moves.length < 3 || moves.length % 2 === 0) {
      commitVersion.current++;
      revealVersion.current++;

      setRound(null);
      setIsCommitting(false);
      setError("Game requires an odd number of at least 3 moves");
      return;
    }

    void createRound(moves);
  }, [moves, createRound, resetRound]);

  useEffect(() => {
    if (!move) return;
    setTaunt(TAUNTS[Math.floor(Math.random() * TAUNTS.length)]);
  }, [move]);

  useEffect(() => {
    if (
      hasMove ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setTick((n) => n + 1);
    }, 540);

    return () => window.clearInterval(id);
  }, [hasMove]);

  const count = moves.length;
  const randomPlayer = count ? moves[tick % count] : undefined;
  const randomCpu = count
    ? moves[(tick + Math.floor(count / 2)) % count]
    : undefined;
  const shown = move ?? randomPlayer;
  const pcShown = pcMove ?? randomCpu;
  const PlayerIcon = shown?.icon;
  const CpuIcon = pcShown?.icon;

  const validMoves = moves.length >= 3 && moves.length % 2 === 1;

  const roundIsCurrent = round ? matchesRoundMoves(round, moves) : false;

  const canRetry =
    validMoves && Boolean(error) && !isCommitting && !isRevealing;

  const t = {
    moveKey: move?.id ?? "none",
    playerKey: move?.id ?? `random-${tick}`,
    playerAnim: hasMove ? "arena-slam" : "arena-flip",
    live: hasMove ? ("polite" as const) : ("off" as const),
    moveName: shown?.label ?? "RANDOM",
    playerIcon: PlayerIcon ? <PlayerIcon /> : "?",
    cpuKey: pcShown?.id ?? `random-${tick}`,
    cpuName: pcShown?.label ?? "RANDOM",
    cpuIcon: CpuIcon ? <CpuIcon /> : "?",
    cpuStatus: hasMove ? "THINKING" : "READY",
    cpuDot: hasMove ? "animate-pulse" : "opacity-40",
    taunt: hasMove ? taunt : "",
    tauntAnim: hasMove ? "arena-slam" : "invisible",
  };

  const handleClick = async () => {
    if (isCommitting || revealInFlight.current) return;

    if (error) {
      if (validMoves) {
        void createRound(moves);
      }
      return;
    }

    if (playButton === "Play Again") {
      resetRound();
      void createRound(moves);
      return;
    }

    if (playButton !== "Ready" || !round || !roundIsCurrent || !shown) {
      return;
    }

    const activeRound = round;
    const playerMove = shown;
    const version = ++revealVersion.current;

    revealInFlight.current = true;

    setIsRevealing(true);
    setVerification(null);
    setError(null);

    try {
      const revealData = await revealRound(
        activeRound,
        toMoveSnapshot(playerMove),
      );

      if (version !== revealVersion.current) return;

      setRevealed(revealData);

      const isValid = await verifyReveal(activeRound, revealData);

      if (version !== revealVersion.current) return;

      const latestMoves = usePlayerMoveStore.getState().moves;

      if (!matchesRoundMoves(activeRound, latestMoves)) return;

      if (!isValid) {
        setVerification(false);
        setError("HMAC verification failed. A new commitment is required.");
        return;
      }

      const cpuMove = fromMoveSnapshot(revealData.move);

      setVerification(true);

      const result = handlePlayClick(playerMove, cpuMove);

      if (result === undefined) {
        setError("Could not resolve the round. Please retry.");
        return;
      }

      toastRef.current?.show(result);
    } catch (err) {
      if (version === revealVersion.current) {
        setError(err instanceof Error ? err.message : "Reveal failed");
      }
    } finally {
      revealInFlight.current = false;
      setIsRevealing(false);
    }
  };

  return (
    <div className="grid w-full min-w-0 grid-cols-1 items-start gap-4 xl:grid-cols-[250px_minmax(0,1fr)]">
      {/* Fairness panel */}
      <div className="min-w-0 xl:sticky xl:top-4">
        <FairnessPanel
          round={round}
          revealed={revealed}
          isCommitting={isCommitting}
          isRevealing={isRevealing}
          verification={verification}
          error={error}
          onVerificationChange={(value) => {
            setVerification(value);
            setError(value ? null : "HMAC verification failed.");
          }}
        />
      </div>

      {/* Arena */}
      <div className="sk-border relative isolate flex min-h-[500px] min-w-0 w-full flex-col items-center justify-between gap-4 p-3 sm:p-6">
        {/* Game area */}
        <div className="relative isolate grid h-full min-h-0 w-full flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 bg-[var(--sk-card)] px-3 text-[var(--sk-ink)] sm:gap-8 sm:px-12 lg:px-20">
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

              <div className="h-6" />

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
                <span className="text-sm font-black text-rose-400">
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
        {/* Move Selection */}
        <div className="flex w-full justify-center px-3 pt-2">
          <MoveSelection />
        </div>
        {/* Controls */}
        <SakugaToast toastRef={toastRef} />

        <SakugaButton
          disabled={
            isCommitting ||
            isRevealing ||
            playButton === "Waiting" ||
            (!roundIsCurrent && !canRetry) ||
            (!shown && playButton !== "Play Again")
          }
          onClick={handleClick}
        >
          {isCommitting
            ? "COMMITTING..."
            : isRevealing
              ? "VERIFYING..."
              : canRetry
                ? "RETRY"
                : playButton}
        </SakugaButton>
      </div>
    </div>
  );
}
