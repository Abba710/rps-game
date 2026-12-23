import { useCallback } from "react";

import { usePlayerMoveStore } from "@/store/move-stage-store";
import { usePlayButtonStore } from "@/store/play-stage-stor";
import { useScoreStore } from "@/store/score-store";

import type { MoveType } from "@/types/gameTypes";
import { determineResult } from "@/domain/determine-result";

const getWinner = (result: "Draw" | "CPU Wins" | "Player Wins") => {
  if (result === "Draw") return;

  if (result === "CPU Wins") {
    useScoreStore.getState().increasePCScore();
    return;
  }

  useScoreStore.getState().increasePlayerScore();
};

export function useReady() {
  const moves = usePlayerMoveStore((state) => state.moves);
  const setMove = usePlayerMoveStore((state) => state.setMove);
  const setStage = usePlayerMoveStore((state) => state.setStage);
  const setPcMove = usePlayerMoveStore((state) => state.setPcMove);

  const playButton = usePlayButtonStore((state) => state.playButton);
  const setPlayButton = usePlayButtonStore((state) => state.setPlayButton);

  const resetRound = useCallback(() => {
    setMove(null);
    setPcMove(null);
    setStage("THINKING");
    usePlayButtonStore.setState(usePlayButtonStore.getInitialState());
  }, [setMove, setPcMove, setStage]);

  const handlePlayClick = (playerMove: MoveType, cpuMove: MoveType) => {
    if (playButton !== "Ready") return;

    const playerIndex = moves.findIndex((item) => item.id === playerMove.id);
    const cpuIndex = moves.findIndex((item) => item.id === cpuMove.id);

    if (playerIndex === -1 || cpuIndex === -1) return;

    setPlayButton("Waiting");
    setMove(playerMove);
    setPcMove(cpuMove);
    setStage("READY");

    const result = determineResult({
      player: { move_index: playerIndex },
      pc: { move_index: cpuIndex },
      moves_lenght: moves.length,
    });

    getWinner(result);
    setPlayButton("Play Again");

    return result;
  };

  return { playButton, handlePlayClick, resetRound };
}
