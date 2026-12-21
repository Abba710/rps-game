import { MoveSelection } from "@/components/bottom";
import { Header } from "@/components/header";
import { Arena } from "@/components/arena";

export function ArenaPage() {
  return (
    <>
      <Header />
      <div className="flex w-[60%] h-[70%] items-center justify-center">
        <Arena></Arena>
      </div>
      <MoveSelection
        moves={[
          "r",
          "paper",
          "scissors",
          "fire",
          "water",
          "air",
          "sponge",
          "wolf",
          "tree",
          "human",
          "asdasdsadasdasdasdasdasdadasdad",
        ]}
      />
    </>
  );
}
