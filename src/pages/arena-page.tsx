import { MoveSelection } from "@/components/bottom";
import { Header } from "@/components/header";
import { Arena } from "@/components/arena";

export function ArenaPage() {
  return (
    <>
      <Header />
      <div className="flex w-[60%] h-[75%] justify-center">
        <Arena></Arena>
      </div>
      <MoveSelection />
    </>
  );
}
