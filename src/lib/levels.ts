export interface Level {
  number: number;
  name: string;
  minMessages: number;
  emoji: string;
}

export const LEVELS: Level[] = [
  { number: 1, name: "Beginner", minMessages: 0, emoji: "🌱" },
  { number: 2, name: "Regular", minMessages: 10, emoji: "💪" },
  { number: 3, name: "Committed", minMessages: 20, emoji: "🔥" },
  { number: 4, name: "Athlete", minMessages: 30, emoji: "⚡" },
  { number: 5, name: "Champion", minMessages: 40, emoji: "🏆" },
];

export const MESSAGES_PER_LEVEL = 10;

export function getLevelForMessageCount(count: number): Level {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (count >= LEVELS[i].minMessages) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export function getProgressToNextLevel(count: number): {
  current: number;
  required: number;
  percentage: number;
} {
  const currentLevel = getLevelForMessageCount(count);
  const currentLevelIndex = LEVELS.findIndex(
    (l) => l.number === currentLevel.number
  );
  const nextLevel = LEVELS[currentLevelIndex + 1];

  if (!nextLevel) {
    return {
      current: MESSAGES_PER_LEVEL,
      required: MESSAGES_PER_LEVEL,
      percentage: 100,
    };
  }

  const progressInLevel = count - currentLevel.minMessages;
  const messagesNeeded = nextLevel.minMessages - currentLevel.minMessages;
  const percentage = Math.round((progressInLevel / messagesNeeded) * 100);

  return { current: progressInLevel, required: messagesNeeded, percentage };
}
