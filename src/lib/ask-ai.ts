import { API_URL } from "@/consts";
import type { ChatHistoryMessage } from "@/hooks/use-ai-support-chat";

export const askAi = async (
  history: ChatHistoryMessage[],
  movesText: string,
): Promise<string> => {
  const response = await fetch(`${API_URL}/api/ai-support`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages: history,
      moves: movesText,
    }),
  });

  if (!response.ok) {
    throw new Error(`AI request failed: ${response.status}`);
  }

  const data: { message: string } = await response.json();

  if (typeof data.message !== "string" || !data.message.trim()) {
    throw new Error("Invalid AI response.");
  }

  return data.message;
};
