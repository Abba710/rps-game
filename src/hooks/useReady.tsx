import { usePlayerMoveStore } from "@/store/move-stage-store";
import { usePlayButtonStore } from "@/store/play-stage-stor";
import type { MoveType } from "@/types/gameTypes";

// 1. кнопка реди меняется на waiting и блокирется
// 2. кнопки выбора так же блокируются
// 3. Компьютер выбирает 1 из 3х форм
export function useReady() {
  const setMove = usePlayerMoveStore((state) => state.setMove);
  const setStage = usePlayerMoveStore((state) => state.setStage);
  const playButton = usePlayButtonStore((state) => state.playButton);
  const setPlayButton = usePlayButtonStore((state) => state.setPlayButton);
  const setPcMove = usePlayerMoveStore((state) => state.setPcMove);

  const handlePlayClick = (
    playButton: "Ready" | "Waiting" | "Play Again",
    shown: MoveType,
    randomCpu: MoveType,
  ) => {
    if (playButton === "Ready") {
      setPlayButton("Waiting");
      setMove(shown);
      setPcMove(randomCpu);
      setStage("READY");
    }
  };
  return { playButton, handlePlayClick };
}
