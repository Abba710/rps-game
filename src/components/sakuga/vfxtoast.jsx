import { useImperativeHandle, useRef } from "react";

export function SakugaToast({ toastRef }) {
  const elementRef = useRef(null);

  useImperativeHandle(toastRef, () => ({
    show: (message) => elementRef.current?.show(message),
    hide: () => elementRef.current?.hide(),
  }));

  return (
    <sakuga-toast
      ref={elementRef}
      style={{
        position: "fixed",
        top: "144px",
      }}
    />
  );
}
