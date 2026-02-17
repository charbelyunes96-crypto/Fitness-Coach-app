"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { getLevelForMessageCount, Level } from "@/lib/levels";

const STORAGE_KEY = "fitness-coach-progress";

interface ProgressState {
  messageCount: number;
}

export function useProgress() {
  const [messageCount, setMessageCount] = useState(0);
  const [currentLevel, setCurrentLevel] = useState<Level>(
    getLevelForMessageCount(0)
  );
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const previousLevelRef = useRef<number>(1);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: ProgressState = JSON.parse(stored);
        setMessageCount(parsed.messageCount);
        const level = getLevelForMessageCount(parsed.messageCount);
        setCurrentLevel(level);
        previousLevelRef.current = level.number;
      }
    } catch {
      // Ignore localStorage errors
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      const state: ProgressState = { messageCount };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore
    }
  }, [messageCount, loaded]);

  useEffect(() => {
    const newLevel = getLevelForMessageCount(messageCount);
    setCurrentLevel(newLevel);
    if (loaded && newLevel.number > previousLevelRef.current) {
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
    }
    previousLevelRef.current = newLevel.number;
  }, [messageCount, loaded]);

  const incrementMessages = useCallback(() => {
    setMessageCount((prev) => prev + 1);
  }, []);

  const dismissLevelUp = useCallback(() => {
    setShowLevelUp(false);
  }, []);

  return {
    messageCount,
    currentLevel,
    showLevelUp,
    dismissLevelUp,
    incrementMessages,
    loaded,
  };
}
