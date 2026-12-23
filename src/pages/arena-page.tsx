import { Header } from "@/components/header";
import { Arena } from "@/components/arena";

export function ArenaPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 items-start px-4 pb-6">
        <Arena />
      </main>
    </div>
  );
}
