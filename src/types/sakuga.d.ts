// src/types/sakuga.d.ts
import type * as React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      [tag: `sakuga-${string}`]: React.HTMLAttributes<HTMLElement>;
    }
  }
}
