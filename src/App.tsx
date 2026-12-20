import { useState } from "react";
import "@/App.css";
import { Header } from "@/components/header";
import type { NavType } from "./types/componentsTypes";
import { MoveSelection } from "@/components/bottom";
import { Arena } from "./components/arena";
function App() {
  const [page, setPage] = useState<NavType>("home");
  return (
    <div className="w-full h-full p-12 overflow-hidden">
      <Header setPage={setPage} />
      <Arena></Arena>
      <MoveSelection
        moves={[
          "rock",
          "paper",
          "scissors",
          "fire",
          "water",
          "air",
          "sponge",
          "wolf",
          "tree",
          "human",
        ]}
      />{" "}
    </div>
  );
}

export default App;
