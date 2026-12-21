import type { Dispatch, SetStateAction } from "react";
import type { NavType } from "@/types/componentsTypes";
import { SakugaTabs } from "@/components/sakuga/vfxTabs";
type NavigationProps = {
  setPage: Dispatch<SetStateAction<NavType>>;
};

export function Navigation({ setPage }: NavigationProps) {
  return (
    <nav aria-label="Game navigation" className="flex items-center justify-end">
      <SakugaTabs setPage={setPage} />
    </nav>
  );
}
