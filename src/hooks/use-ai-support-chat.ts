import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { MoveType } from "@/types/gameTypes";
export type GameContext = {
  moves: MoveType[];
  rules: string;
};
export type MessageRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
};

export type ChatHistoryMessage = Pick<ChatMessage, "role" | "content">;

type UseAiSupportChatProps = {
  movesText: string;
  onSendMessage: (
    history: ChatHistoryMessage[],
    movesText: string,
  ) => Promise<string>;
};

function createMessage(role: MessageRole, content: string): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    createdAt: new Date().toISOString(),
  };
}

export function useAiSupportChat({
  onSendMessage,
  movesText,
}: UseAiSupportChatProps) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const sendingRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [dialog, setDialog] = useState<ChatMessage[]>(() => [
    createMessage(
      "assistant",
      "Hi! I'm your game assistant. Ask me anything about the game, its rules or how fairness verification works.",
    ),
  ]);

  // Scroll to the latest message.
  useEffect(() => {
    if (!open) return;

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [dialog, isSending, open]);

  // Send message to AI.
  const handleSend = useCallback(async (): Promise<void> => {
    const text = message.trim();

    if (!text || sendingRef.current) return;

    sendingRef.current = true;
    setIsSending(true);
    setMessage("");
    setError("");

    const userMessage = createMessage("user", text);
    const nextDialog = [...dialog, userMessage];

    setDialog(nextDialog);

    try {
      if (!onSendMessage) {
        throw new Error("AI support is not connected.");
      }

      const history: ChatHistoryMessage[] = nextDialog.map(
        ({ role, content }) => ({
          role,
          content,
        }),
      );

      const response = await onSendMessage(history, movesText);
      if (typeof response !== "string" || !response.trim()) {
        throw new Error("AI returned an invalid response.");
      }

      setDialog((prev) => [...prev, createMessage("assistant", response)]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  }, [message, dialog, onSendMessage, movesText]);

  // Enter sends, Shift + Enter creates a new line.
  const handleInputKeyDown = useCallback(
    (e: KeyboardEvent<HTMLElement>): void => {
      if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) {
        return;
      }

      e.preventDefault();
      void handleSend();
    },
    [handleSend],
  );

  return {
    open,
    setOpen,
    message,
    setMessage,
    dialog,
    isSending,
    error,
    messagesEndRef,
    handleSend,
    handleInputKeyDown,
  };
}
