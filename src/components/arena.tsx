export function Arena() {
  return (
    <div className="relative isolate flex h-full w-full items-center justify-between overflow-hidden sk-border bg-[var(--sk-card)] px-5 sm:px-12 lg:px-20 text-[var(--sk-ink)]">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Player */}
      <div className="relative z-10 flex w-[42%] flex-col gap-5 sm:gap-8">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
          <span className="text-xs font-black tracking-[0.2em] opacity-60">
            PLAYER 01
          </span>
        </div>

        <div className="sk-border relative overflow-hidden bg-sky-500/10 p-4 sm:p-7">
          <div className="absolute -right-4 -top-8 text-8xl font-black italic opacity-[0.06]">
            01
          </div>

          <h2 className="font-['Nunito_Sans'] text-2xl font-black italic sm:text-4xl">
            YOU
          </h2>

          <div className="my-5 flex aspect-square max-h-40 items-center justify-center border-2 border-sky-400/30 bg-sky-400/10 sm:my-8">
            <span className="font-['Nunito_Sans'] text-6xl font-black italic sm:text-8xl">
              R
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-widest opacity-50">
              YOUR MOVE
            </span>
            <span className="text-sm font-black text-sky-400">ROCK</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold tracking-widest opacity-50">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          READY
        </div>
      </div>

      {/* VS */}
      <div className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <div className="absolute h-24 w-24 rotate-45 border-2 border-[var(--sk-ink)] opacity-10 sm:h-32 sm:w-32" />
        <span className="font-['Nunito_Sans'] text-4xl font-black italic tracking-tighter text-[var(--sk-ink)] sm:text-6xl">
          VS
        </span>
        <span className="mt-1 text-[9px] font-black tracking-[0.3em] opacity-40">
          ROUND 01
        </span>
      </div>

      {/* CPU */}
      <div className="relative z-10 flex w-[42%] flex-col items-end gap-5 text-right sm:gap-8">
        <div className="flex items-center gap-3">
          <span className="text-xs font-black tracking-[0.2em] opacity-60">
            CPU 01
          </span>
          <div className="h-3 w-3 rounded-full bg-rose-400 shadow-[0_0_12px_#fb7185]" />
        </div>

        <div className="sk-border relative w-full overflow-hidden bg-rose-500/10 p-4 sm:p-7">
          <div className="absolute -left-4 -top-8 text-8xl font-black italic opacity-[0.06]">
            02
          </div>

          <h2 className="font-['Nunito_Sans'] text-2xl font-black italic sm:text-4xl">
            CPU
          </h2>

          <div className="my-5 flex aspect-square max-h-40 items-center justify-center border-2 border-rose-400/30 bg-rose-400/10 sm:my-8">
            <span className="font-['Nunito_Sans'] text-6xl font-black italic sm:text-8xl">
              ?
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-black text-rose-400">UNKNOWN</span>
            <span className="text-xs font-bold tracking-widest opacity-50">
              CPU MOVE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold tracking-widest opacity-50">
          THINKING
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />
        </div>
      </div>
    </div>
  );
}
