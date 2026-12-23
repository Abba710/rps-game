import { useEffect, useRef } from "react";

export function CopyButton({ onClick, value, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.addEventListener("click", onClick);

    return () => {
      element.removeEventListener("click", onClick);
    };
  }, [onClick]);

  return <sakuga-button value={value} ref={ref} {...props} />;
}
