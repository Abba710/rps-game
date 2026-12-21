import { useEffect, useState } from "react";
import "@/App.css";
import type { NavType } from "./types/componentsTypes";

import { Navigation } from "@/components/navigation";
import { ArenaPage } from "./pages/arena-page";
import { motion, AnimatePresence } from "motion/react";
import { SettingsPage } from "@/pages/settings-page";

function App() {
  const [page, setPage] = useState<NavType>("Arena");

  const pages = {
    Arena: ArenaPage,
    Settings: SettingsPage,
  };

  const ActivePage = pages[page] ?? pages.Arena;

  useEffect(() => {
    console.log("page:", page);
    console.log("keys:", Object.keys(pages));
    console.log("match:", pages[page]);
  }, [page]);

  return (
    <div className="flex flex-col justify-between items-center w-full h-full p-12 gap-8 overflow-hidden">
      <Navigation setPage={setPage} />
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="w-full h-full flex flex-col justify-center items-center"
        >
          <ActivePage />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
