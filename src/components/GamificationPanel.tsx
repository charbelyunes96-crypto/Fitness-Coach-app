"use client";

import type { Level } from "@/lib/levels";
import { getProgressToNextLevel } from "@/lib/levels";
import { LevelBadge } from "./LevelBadge";
import { ProgressBar } from "./ProgressBar";

interface GamificationPanelProps {
  messageCount: number;
  currentLevel: Level;
  showLevelUp: boolean;
  onDismissLevelUp: () => void;
  onNewChat: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export function GamificationPanel({
  messageCount,
  currentLevel,
  showLevelUp,
  onDismissLevelUp,
  onNewChat,
  isOpen = false,
  onClose,
}: GamificationPanelProps) {
  const progress = getProgressToNextLevel(messageCount);

  const panelContent = (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-charcoal-500">
          Your Progress
        </h2>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden text-charcoal-500 hover:text-gray-300 transition-colors"
            aria-label="Close panel"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        )}
      </div>

      <LevelBadge level={currentLevel} />

      <div className="bg-charcoal-700 rounded-xl px-4 py-3">
        <div className="text-xs text-charcoal-500 uppercase tracking-wider font-medium mb-1">
          Messages Sent
        </div>
        <div className="text-2xl font-bold text-white">{messageCount}</div>
      </div>

      {currentLevel.number < 5 && (
        <div>
          <div className="text-xs text-charcoal-500 uppercase tracking-wider font-medium mb-3">
            Progress to Next Level
          </div>
          <ProgressBar
            percentage={progress.percentage}
            current={progress.current}
            required={progress.required}
          />
        </div>
      )}

      {showLevelUp && (
        <div
          className="bg-accent-muted border border-accent/30 rounded-xl px-4 py-3
                     animate-pulse text-center"
          role="alert"
        >
          <div className="text-lg mb-1">{currentLevel.emoji}</div>
          <div className="text-sm font-semibold text-accent-light">
            Level Up!
          </div>
          <div className="text-xs text-gray-400 mt-0.5">
            You reached {currentLevel.name}
          </div>
          <button
            onClick={onDismissLevelUp}
            className="text-xs text-charcoal-500 hover:text-gray-300 mt-2 transition-colors"
          >
            Dismiss
          </button>
        </div>
      )}

      <button
        onClick={onNewChat}
        className="w-full text-sm text-charcoal-500 hover:text-gray-300
                   border border-charcoal-600 hover:border-charcoal-500
                   rounded-xl px-4 py-2.5 transition-colors duration-150"
      >
        New Chat Session
      </button>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-80 border-l border-charcoal-600 bg-charcoal-800 overflow-y-auto">
        {panelContent}
      </aside>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside
            className="absolute right-0 top-0 h-full w-80 bg-charcoal-800
                       shadow-2xl overflow-y-auto
                       animate-[slideIn_200ms_ease-out]"
          >
            {panelContent}
          </aside>
        </div>
      )}
    </>
  );
}
