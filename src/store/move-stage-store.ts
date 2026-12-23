import { create } from "zustand";
import { Scissors, Hand, Stone } from "lucide-react";
import type { MoveType } from "@/types/gameTypes";
type StageType = "THINKING" | "READY";

const DEFAULT_MOVES: MoveType[] = [
  { id: "0", label: "Rock", icon: Stone },
  { id: "1", label: "Paper", icon: Hand },
  { id: "2", label: "Scissors", icon: Scissors },
];

interface Moves {
  moves: MoveType[];
  selectedMove: MoveType | null;
  selectedPCMove: MoveType | null;

  setMove: (move: MoveType) => void;
  setPcMove: (move: MoveType) => void;
  setMoves: (moves: MoveType[]) => void;
  stage: StageType;
  setStage: (stage: StageType) => void;
}

export const usePlayerMoveStore = create<Moves>()((set) => ({
  moves: DEFAULT_MOVES,
  selectedMove: null,
  selectedPCMove: null,

  setMove: (move) => set({ selectedMove: move }),
  setPcMove: (move) => set({ selectedPCMove: move }),
  setMoves: (moves) => set({ moves }),

  stage: "THINKING",
  setStage: (stage) => set({ stage }),
}));
