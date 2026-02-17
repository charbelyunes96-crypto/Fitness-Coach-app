"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/hooks/useChat";
import { MessageBubble } from "./MessageBubble";
import { ChatInput } from "./ChatInput";

interface ChatPanelProps {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  onSend: (message: string) => void;
  onClearError: () => void;
}

export function ChatPanel({
  messages,
  isLoading,
  error,
  onSend,
  onClearError,
}: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-shrink-0 border-b border-charcoal-600 bg-charcoal-800 px-6 py-4">
        <h1 className="text-lg font-semibold text-white">Fitness Coach AI</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">
          Your personal fitness and wellness assistant
        </p>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-4">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <div className="text-4xl mb-4">💪</div>
              <h2 className="text-lg font-medium text-gray-300 mb-2">
                Ready to start training?
              </h2>
              <p className="text-sm text-charcoal-500">
                Ask about workouts, nutrition, mobility, or anything
                fitness-related. I&apos;ll create personalized plans based on
                your goals and experience.
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="bg-charcoal-700 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-charcoal-500 animate-bounce [animation-delay:0ms]" />
                <span className="w-2 h-2 rounded-full bg-charcoal-500 animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 rounded-full bg-charcoal-500 animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="flex justify-center mb-4">
            <div
              className="bg-red-900/30 border border-red-800/50 rounded-xl px-4 py-2
                          text-red-300 text-sm flex items-center gap-2"
            >
              <span>{error}</span>
              <button
                onClick={onClearError}
                className="text-red-400 hover:text-red-300 ml-2"
                aria-label="Dismiss error"
              >
                &times;
              </button>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSend={onSend} disabled={isLoading} />
    </div>
  );
}
