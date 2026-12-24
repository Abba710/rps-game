import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Avatar, AvatarFallback } from "../ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent, MessageAvatar } from "../ui/message";

import { Button } from "@/components/ui/button";
import { SakugaTooltip } from "../sakuga/vfxtooltip";
import { SakugaInput } from "../sakuga/vfxinput";

import { Send, X } from "lucide-react";

import {
  useAiSupportChat,
  type ChatHistoryMessage,
} from "@/hooks/use-ai-support-chat";
import type { MoveType } from "@/types/gameTypes";

type AiSupportChatProps = {
  moves: MoveType[];
  onSendMessage: (
    history: ChatHistoryMessage[],
    movesText: string,
  ) => Promise<string>;
};

export function AiSupportChat({ moves, onSendMessage }: AiSupportChatProps) {
  const movesText = moves
    .map((move, index) => `${index}. ${move.label} (id: ${move.id})`)
    .join("\n");

  const {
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
  } = useAiSupportChat({ onSendMessage, movesText });

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className="fixed bottom-6 right-11 z-50"
        render={
          <button type="button" aria-label="Open game assistant">
            <SakugaTooltip />
          </button>
        }
      />

      <PopoverContent
        side="top"
        align="end"
        sideOffset={12}
        className="sk-border flex h-[520px] w-[380px] max-w-[calc(100vw-24px)] flex-col overflow-hidden bg-[var(--sk-card)] p-0 font-['Nunito_Sans'] text-[var(--sk-ink)] shadow-2xl"
      >
        {/* Header */}
        <div className="sk-border flex shrink-0 items-center justify-between border-x-0 border-t-0 p-4">
          <div className="flex items-center gap-3">
            <div className="sk-border flex h-11 w-11 items-center justify-center rounded-full border-rose-400/30 bg-rose-400/10">
              <Avatar>
                <AvatarFallback className="bg-transparent font-black text-rose-400">
                  AI
                </AvatarFallback>
              </Avatar>
            </div>

            <div className="flex min-w-0 flex-col gap-0.5">
              <h2 className="text-xl font-black italic tracking-tight">
                GAME ASSISTANT
              </h2>

              <span className="text-[9px] font-black tracking-[0.2em] opacity-50">
                AI SUPPORT SYSTEM
              </span>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="opacity-50 transition-opacity hover:opacity-100"
          >
            <X className="size-4" />
          </Button>
        </div>

        {/* Messages */}
        <div
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4"
        >
          {dialog.map((item) => {
            const isUser = item.role === "user";

            return (
              <Message
                key={item.id}
                align={isUser ? "end" : "start"}
                className="gap-2"
              >
                <MessageAvatar
                  className={`sk-border size-8 shrink-0 rounded-full ${
                    isUser
                      ? "border-sky-400/30 bg-sky-400/10"
                      : "border-rose-400/30 bg-rose-400/10"
                  }`}
                >
                  <Avatar className="size-full">
                    <AvatarFallback
                      className={`bg-transparent text-[10px] font-black ${
                        isUser ? "text-sky-400" : "text-rose-400"
                      }`}
                    >
                      {isUser ? "ME" : "AI"}
                    </AvatarFallback>
                  </Avatar>
                </MessageAvatar>

                <MessageContent className="min-w-0">
                  <Bubble
                    variant="muted"
                    className={`sk-border rounded-xl ${
                      isUser
                        ? "border-sky-400/20 bg-sky-500/10"
                        : "border-rose-400/20 bg-rose-500/10"
                    }`}
                  >
                    <BubbleContent className="text-sm font-semibold leading-relaxed">
                      {item.content}
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            );
          })}

          {/* Loading */}
          {isSending && (
            <Message className="gap-2">
              <MessageAvatar className="sk-border size-8 shrink-0 rounded-full border-rose-400/30 bg-rose-400/10">
                <Avatar className="size-full">
                  <AvatarFallback className="bg-transparent text-[10px] font-black text-rose-400">
                    AI
                  </AvatarFallback>
                </Avatar>
              </MessageAvatar>

              <MessageContent>
                <Bubble
                  variant="muted"
                  className="sk-border rounded-xl border-rose-400/20 bg-rose-500/10"
                >
                  <BubbleContent>
                    <span className="animate-pulse text-xs font-black tracking-widest text-rose-400">
                      THINKING...
                    </span>
                  </BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="sk-border shrink-0 border-x-0 border-b-0 p-3">
          {error && (
            <p role="alert" className="mb-2 text-xs font-bold text-rose-400">
              {error}
            </p>
          )}

          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <SakugaInput
                message={message}
                setMessage={setMessage}
                type="text"
                label="Message"
                name="message"
                placeholder="Ask about the game..."
                disabled={isSending}
                onKeyDown={handleInputKeyDown}
              />
            </div>

            <Button
              type="button"
              size="icon"
              disabled={!message.trim() || isSending}
              onClick={() => void handleSend()}
              aria-label="Send message"
              className="sk-border size-10 shrink-0 rounded-full bg-sky-500/15 text-sky-400 transition-all hover:bg-sky-500/25 hover:text-sky-300"
            >
              <Send className="size-4" />
            </Button>
          </div>

          <p className="mt-2 text-center text-[9px] font-black tracking-[0.15em] opacity-30">
            ENTER TO SEND
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
