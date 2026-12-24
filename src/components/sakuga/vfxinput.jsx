import { useEffect, useRef } from "react";

export function SakugaInput({ setMessage, message, ...props }) {
  return (
    <sakuga-input
      value={message}
      onInput={(e) => {
        setMessage(String(e.target.value));
      }}
      placeholder="Input your question"
      {...props}
    />
  );
}
