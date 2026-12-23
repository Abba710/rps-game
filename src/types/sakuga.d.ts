// src/types/sakuga.d.ts
import type * as React from "react";
import type { HTMLAttributes, ReactElement } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      [tag: `sakuga-${string}`]: React.HTMLAttributes<HTMLElement>;
    }
  }
}
type Item = {
  id: number;
  label: string;
};

type Props = {
  items?: Item[];
  onReorder?: (items: Item[]) => void;
} & HTMLAttributes<HTMLElement>;

declare module "@/components/sakuga/vfxsortable" {
  import type { ReactElement } from "react";

  type Item = {
    id: number;
    label: string;
  };

  type Props = {
    items?: Item[];
    onReorder?: (items: Item[]) => void;
  };

  export function SakugaSortable(props: Props): ReactElement;
}
