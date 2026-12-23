import { MoveContextMenu } from "@/components/settings/move-context-menu";
import { MoveOrder } from "@/components/settings/move-order";
import { SakugaButton } from "@/components/sakuga/vfxbutton";
import { SakugaSortable } from "@/components/sakuga/vfxsortable";
import { generateEpicLabel } from "@/lib/generateLabel";
import { usePlayerMoveStore } from "@/store/move-stage-store";
import { Swords, Stone, Hand, Shield, Scissors, Sword } from "lucide-react";
import { useState, type MouseEvent } from "react";

const PANEL = "sk-border flex h-[622px] flex-col overflow-hidden";
const PANEL_HEAD = "flex shrink-0 items-center justify-between gap-3 px-5 py-4";
const PANEL_TITLE = "font-['Nunito_Sans'] text-lg font-black italic";
const SCROLL =
  "min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-5";
const CAPTION = "text-[10px] font-black tracking-[0.2em] opacity-50";

export const ICONS = [Sword, Stone, Swords, Shield, Scissors, Hand];

const ICON_NAMES = ["Sword", "Stone", "Swords", "Shield", "Scissors", "Hand"];

type MenuState = { index: number; x: number; y: number };

export function SettingsPage() {
  const moves = usePlayerMoveStore((state) => state.moves);
  const setMoves = usePlayerMoveStore((state) => state.setMoves);
  const [menu, setMenu] = useState<MenuState | null>(null);

  function openMenu(event: MouseEvent, index: number) {
    event.preventDefault();
    setMenu({ index, x: event.clientX, y: event.clientY });
  }

  function closeMenu() {
    setMenu(null);
  }

  function createMove() {
    const icon = ICONS[Math.floor(Math.random() * ICONS.length)];

    return {
      id: crypto.randomUUID(),
      label: generateEpicLabel(),
      icon,
    };
  }

  function addMove() {
    setMoves([...moves, createMove(), createMove()]);
  }

  function renameAt(index: number, label: string) {
    setMoves(moves.map((move, i) => (i === index ? { ...move, label } : move)));
  }

  function deleteAt(index: number) {
    if (moves.length <= 3 || !moves[index]) {
      closeMenu();
      return;
    }

    const neighborIndex = index === moves.length - 1 ? index - 1 : index + 1;

    setMoves(moves.filter((_, i) => i !== index && i !== neighborIndex));

    closeMenu();
  }

  const stats = ICONS.map((Icon, i) => (
    <div key={ICON_NAMES[i]} className="sk-border flex items-center gap-3 p-3">
      <Icon aria-hidden="true" className="h-5 w-5 text-sky-400" />

      <div className="flex flex-col">
        <span className="text-xl font-black italic leading-none">
          {moves.filter((move) => move.icon === Icon).length}
        </span>

        <span className={CAPTION}>{ICON_NAMES[i]}</span>
      </div>
    </div>
  ));

  let list = (
    <SakugaSortable
      items={moves}
      onReorder={setMoves}
      onContextMenu={openMenu}
    />
  );

  if (moves.length === 0) {
    list = (
      <p className="sk-border p-8 text-center text-sm font-bold opacity-60">
        No moves yet. Press "Add 2 moves" to create new moves.
      </p>
    );
  }

  let contextMenu = null;

  if (menu && moves[menu.index]) {
    contextMenu = (
      <MoveContextMenu
        key={`${menu.index}-${menu.x}-${menu.y}`}
        x={menu.x}
        y={menu.y}
        label={moves[menu.index].label}
        onRename={(label) => renameAt(menu.index, label)}
        onDelete={() => deleteAt(menu.index)}
        onClose={closeMenu}
      />
    );
  }

  return (
    <div className="relative isolate flex h-[99%] min-h-0 w-full justify-center overflow-hidden bg-[var(--sk-card)] p-3 text-[var(--sk-ink)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="flex min-h-0 w-full max-w-[648px] flex-col gap-5">
        <header className="flex shrink-0 flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className={CAPTION}>SETTINGS / PLAYER 01</span>

            <h1 className="font-['Nunito_Sans'] text-3xl font-black italic sm:text-4xl">
              Move loadout
            </h1>

            <p className="text-sm font-bold opacity-60">
              Build your set of moves and choose the order they appear in.
            </p>
          </div>

          <SakugaButton onClick={addMove}>Add 2 moves</SakugaButton>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,300px)] grid-rows-[minmax(0,3fr)_minmax(0,2fr)] justify-center gap-12 lg:grid-cols-[repeat(2,minmax(0,300px))] lg:grid-rows-[minmax(0,1fr)]">
          <main className={PANEL}>
            <div className={PANEL_HEAD}>
              <h2 className={PANEL_TITLE}>Your moves</h2>
              <span className={CAPTION}>{moves.length} TOTAL</span>
            </div>

            <p className="shrink-0 px-5 pb-4 text-xs font-bold opacity-50">
              Drag to reorder. Right-click to rename or delete a pair. Deleting
              a move also removes its adjacent neighbor.
            </p>

            <div className={SCROLL}>
              <div className="relative overflow-clip">{list}</div>
            </div>
          </main>

          <aside className={PANEL}>
            <div className={PANEL_HEAD}>
              <h2 className={PANEL_TITLE}>Overview</h2>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2 px-5 pb-4">
              {stats}
            </div>

            <span className={`${CAPTION} shrink-0 px-5 pb-2`}>ORDER</span>

            <div className={SCROLL}>
              <MoveOrder moves={moves} />
            </div>
          </aside>
        </div>
      </div>

      {contextMenu}
    </div>
  );
}
