import { Header } from "@/components/header";
import { Arena } from "@/components/arena";
import { usePlayerMoveStore } from "@/store/move-stage-store";
import { AiSupportChat } from "@/components/ai/chat-popover";
import { askAi } from "@/lib/ask-ai";

export function ArenaPage() {
  const moves = usePlayerMoveStore((state) => state.moves);
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 items-start px-4 pb-6">
        <Arena />
        <AiSupportChat moves={moves} onSendMessage={askAi} />
      </main>
    </div>
  );
}
