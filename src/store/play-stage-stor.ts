import type { PlayButtonType } from "@/types/gameTypes";
import { create } from "zustand";

interface PlayButtonStore {
  playButton: PlayButtonType;
  setPlayButton: (playButton: PlayButtonType) => void;
}

export const usePlayButtonStore = create<PlayButtonStore>((set) => ({
  playButton: "Ready",
  setPlayButton: (playButton) => set({ playButton }),
}));
