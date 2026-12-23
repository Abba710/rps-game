import { usePlayerMoveStore } from "@/store/move-stage-store";
import { usePlayButtonStore } from "@/store/play-stage-stor";
import type { MoveType } from "@/types/gameTypes";
import { determineResult } from "@/domain/determine-result";
import { useScoreStore } from "@/store/score-store";

const getWinner = (result: "Draw" | "CPU Wins" | "Player Wins") => {
  if (result === "Draw") return;
  if (result === "CPU Wins") {
    useScoreStore.getState().increasePCScore();
    return;
  }
  useScoreStore.getState().increasePlayerScore();
  return;
};

export function useReady() {
  const moves = usePlayerMoveStore((state) => state.moves);
  const setMove = usePlayerMoveStore((state) => state.setMove);
  const setStage = usePlayerMoveStore((state) => state.setStage);
  const setPcMove = usePlayerMoveStore((state) => state.setPcMove);
  const playButton = usePlayButtonStore((state) => state.playButton);
  const setPlayButton = usePlayButtonStore((state) => state.setPlayButton);

  const resetRound = () => {
    usePlayerMoveStore.getState().setMove(null);
    usePlayerMoveStore.getState().setPcMove(null);
    usePlayerMoveStore.getState().setStage("THINKING");
    usePlayButtonStore.setState(usePlayButtonStore.getInitialState());
  };

  const handlePlayClick = (shown: MoveType, randomCpu: MoveType) => {
    if (playButton === "Play Again") {
      resetRound();
      return;
    }
    if (playButton !== "Ready") return;

    setPlayButton("Waiting");
    setMove(shown);
    setPcMove(randomCpu);
    const moveData = {
      player: { move_index: moves.indexOf(shown) },
      pc: { move_index: moves.indexOf(randomCpu) },
      moves_lenght: moves.length,
    };
    console.log(moves);
    console.log(
      moves.map((move, index) => ({
        index,
        id: move.id,
        label: move.label,
      })),
    );
    setStage("READY");
    const result = determineResult(moveData);
    getWinner(result);
    setPlayButton("Play Again");
    return result;
  };

  return { playButton, handlePlayClick };
}
