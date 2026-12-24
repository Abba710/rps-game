import { Header } from "@/components/header";
import { Arena } from "@/components/arena";
import { AiSupportChat } from "@/components/ai/chat-popover";

export function ArenaPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 items-start px-4 pb-6">
        <Arena />
        <AiSupportChat
          onSendMessage={async (history) => {
            const response = await fetch("/api/ai-support", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ messages: history }),
            });

            if (!response.ok) {
              throw new Error("AI request failed");
            }

            const data: { message: string } = await response.json();

            return data.message;
          }}
        />
      </main>
    </div>
  );
}
