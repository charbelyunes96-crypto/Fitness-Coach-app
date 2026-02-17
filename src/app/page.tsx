"use client";

import { useState } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { GamificationPanel } from "@/components/GamificationPanel";
import { useChat } from "@/hooks/useChat";
import { useProgress } from "@/hooks/useProgress";

export default function Home() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const progress = useProgress();
  const chat = useChat(progress.incrementMessages);

  if (!progress.loaded) {
    return (
      <div className="h-dvh bg-charcoal-900 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-dvh flex bg-charcoal-900">
      <div className="flex-1 min-w-0 relative">
        <ChatPanel
          messages={chat.messages}
          isLoading={chat.isLoading}
          error={chat.error}
          onSend={chat.sendMessage}
          onClearError={chat.clearError}
        />

        <button
          onClick={() => setDrawerOpen(true)}
          className="lg:hidden fixed bottom-24 right-4 z-40
                     w-12 h-12 rounded-full bg-charcoal-700 border border-charcoal-600
                     flex items-center justify-center shadow-lg
                     hover:bg-charcoal-600 transition-colors duration-150"
          aria-label="Open progress panel"
        >
          <span className="text-lg">{progress.currentLevel.emoji}</span>
        </button>
      </div>

      <GamificationPanel
        messageCount={progress.messageCount}
        currentLevel={progress.currentLevel}
        showLevelUp={progress.showLevelUp}
        onDismissLevelUp={progress.dismissLevelUp}
        onNewChat={chat.resetChat}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
