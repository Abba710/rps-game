import { useEffect, useRef } from "react";

export function SakugaButton({ onClick, style = {}, block = false, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !onClick) return;

    element.addEventListener("click", onClick);
    return () => element.removeEventListener("click", onClick);
  }, [onClick]);

  return (
    <sakuga-button
      ref={ref}
      style={style}
      data-block={block || undefined}
      {...props}
    />
  );
}
