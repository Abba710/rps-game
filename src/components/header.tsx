type InfoProps = {
  roundCount: number;
  playerCount: number;
  pcCount: number;
};

type HeaderProps = {
  roundCount?: number;
  playerCount?: number;
  pcCount?: number;
};

const border = "sk-border";

function AppTitle() {
  return (
    <div
      className={`${border} flex shrink-0 items-center bg-[var(--sk-card)] px-5 py-3 text-[var(--sk-ink)] select-none`}
    >
      <h1 className="font-['Nunito_Sans'] text-3xl font-extrabold italic leading-none tracking-tight sm:text-4xl">
        Janken+
      </h1>
    </div>
  );
}

function Info({ roundCount, playerCount, pcCount }: InfoProps) {
  return (
    <section
      aria-label="Match status"
      aria-live="polite"
      className={`${border} flex items-center gap-5 bg-[var(--sk-card)] px-5 py-3 text-[var(--sk-ink)] select-none tabular-nums`}
    >
      <div className="flex flex-col">
        <span className="text-[10px] font-black tracking-[0.2em] opacity-50">
          ROUND
        </span>
        <span className="font-['Nunito_Sans'] text-xl font-black italic leading-none sm:text-2xl">
          {String(roundCount).padStart(2, "0")}
        </span>
      </div>

      <div className="h-9 w-px bg-current opacity-20" />

      <div className="flex items-center gap-3 font-['Nunito_Sans'] text-xl font-black italic sm:text-2xl">
        <span>{playerCount}</span>
        <span className="text-sm opacity-40">:</span>
        <span>{pcCount}</span>
      </div>
    </section>
  );
}

export function Header({
  roundCount = 7,
  playerCount = 3,
  pcCount = 4,
}: HeaderProps) {
  return (
    <header className="flex min-h-24 w-full items-center justify-between gap-3 px-5 py-5 sm:px-12 lg:px-20">
      <AppTitle />

      <Info
        roundCount={roundCount}
        playerCount={playerCount}
        pcCount={pcCount}
      />
    </header>
  );
}
