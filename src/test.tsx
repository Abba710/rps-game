import { useRef } from "react";
import { Button } from "@/components/ui/button";
declare global {
  interface Window {
    SakugaFX: any;
  }
}

export function SakugaTest() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  function handleClick() {
    const fx = window.SakugaFX;

    if (!fx) {
      console.error("SakugaFX not loaded");
      return;
    }

    const { at, ticks, puff, sfx, hollow, later } = fx;
    const button = buttonRef.current;
    if (!button) return;

    const c = at(button);

    ticks(c.x, c.y, {
      dir: -Math.PI / 2,
      n: 8,
      r: 40,
      len: 18,
      fan: 0.6,
      life: 0.5,
    });

    sfx("pon", c.x + 35, c.y - 65, {
      size: 90,
      ...hollow(),
    });

    later(120, () => {
      puff(c.x + 40, c.y - 25, {
        size: 10,
        n: 3,
        vx: 16,
        vy: -14,
      });
    });
  }

  return (
    <Button ref={buttonRef} onClick={handleClick}>
      HIT!
    </Button>
  );
}
