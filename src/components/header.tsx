import { useScoreStore } from "@/store/score-store";

const border = "sk-border";

function AppTitle() {
  return (
    <div
      className={`${border} flex min-h-20 shrink-0 items-center bg-[var(--sk-card)] px-4 text-[var(--sk-ink)] select-none sm:px-6`}
    >
      <h1 className="font-['Nunito_Sans'] text-2xl font-extrabold italic leading-none tracking-tight sm:text-4xl">
        Janken+
      </h1>
    </div>
  );
}

function Info() {
  const playerScore = useScoreStore((state) => state.playerScore);
  const pcScore = useScoreStore((state) => state.pcScore);

  return (
    <section
      aria-label="Match status"
      aria-live="polite"
      className={`${border} flex min-h-20 items-center gap-3 bg-[var(--sk-card)] px-3 text-[var(--sk-ink)] select-none tabular-nums sm:gap-5 sm:px-6`}
    >
      <div className="flex flex-col">
        <span className="text-[9px] font-black tracking-[0.2em] opacity-50 sm:text-[10px]">
          ROUND
        </span>
        <span className="font-['Nunito_Sans'] text-xl font-black italic leading-none sm:text-2xl">
          {playerScore + pcScore}
        </span>
      </div>

      <div className="h-9 w-px bg-current opacity-20" />

      <div className="flex items-center gap-2 font-['Nunito_Sans'] text-xl font-black italic sm:gap-3 sm:text-2xl">
        <span className="text-sky-400">{playerScore}</span>
        <span className="text-sm opacity-40">:</span>
        <span className="text-rose-400">{pcScore}</span>
      </div>
    </section>
  );
}

export function Header() {
  return (
    <header className="w-full px-4 pb-4 pt-4">
      <div className="mx-auto flex w-full max-w-[1600px] items-stretch justify-between px-4 gap-3">
        <AppTitle />
        <Info />
      </div>
    </header>
  );
}
