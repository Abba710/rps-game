import { create } from "zustand";

interface scoreInterface {
  playerScore: number;
  increasePlayerScore: () => void;

  pcScore: number;
  increasePCScore: () => void;
}

export const useScoreStore = create<scoreInterface>()((set) => ({
  playerScore: 0,
  increasePlayerScore: () =>
    set((state) => ({ playerScore: state.playerScore + 1 })),
  pcScore: 0,
  increasePCScore: () => set((state) => ({ pcScore: state.pcScore + 1 })),
}));
