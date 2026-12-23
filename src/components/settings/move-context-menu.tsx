"use client";

import { SakugaButton } from "@/components/sakuga/vfxbutton";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type MoveContextMenuProps = {
  x: number;
  y: number;
  label: string;
  onRename: (label: string) => void;
  onDelete: () => void;
  onClose: () => void;
};

export function MoveContextMenu(props: MoveContextMenuProps) {
  const { x, y, label, onRename, onDelete, onClose } = props;
  const panelRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState(label);
  const [isRenaming, setIsRenaming] = useState(false);

  useEffect(() => {
    if (!isRenaming) panelRef.current?.focus();
  }, [isRenaming]);

  function save() {
    const next = draft.trim();
    if (next) onRename(next);
    onClose();
  }

  function handlePanelKey(event: KeyboardEvent) {
    if (event.key === "Escape") onClose();
  }

  function handleInputKey(event: KeyboardEvent) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) save();
  }

  // keep the menu inside the viewport
  const position = {
    left: Math.max(8, Math.min(x, window.innerWidth - 264)),
    top: Math.max(8, Math.min(y, window.innerHeight - 220)),
  };

  let body = (
    <>
      <SakugaButton onClick={() => setIsRenaming(true)}>Rename</SakugaButton>
      <SakugaButton variant="secondary" onClick={onDelete}>
        Delete
      </SakugaButton>
    </>
  );

  if (isRenaming) {
    body = (
      <>
        <input
          autoFocus
          aria-label="Move name"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleInputKey}
          onFocus={(event) => event.target.select()}
          className="sk-border w-full bg-transparent px-3 py-2 text-sm font-bold"
        />
        <SakugaButton onClick={save}>Save</SakugaButton>
        <SakugaButton variant="secondary" onClick={onClose}>
          Cancel
        </SakugaButton>
      </>
    );
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-40"
        onPointerDown={onClose}
        onContextMenu={(event) => event.preventDefault()}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-label={`Edit ${label}`}
        tabIndex={-1}
        onKeyDown={handlePanelKey}
        style={position}
        className="sk-border arena-pick fixed z-50 flex w-64 flex-col gap-2 bg-[var(--sk-card)] p-3 text-[var(--sk-ink)] outline-none"
      >
        <span className="truncate text-xs font-black tracking-widest opacity-50">
          {label}
        </span>
        {body}
      </div>
    </>
  );
}
