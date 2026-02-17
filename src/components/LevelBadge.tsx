import type { Level } from "@/lib/levels";

interface LevelBadgeProps {
  level: Level;
}

export function LevelBadge({ level }: LevelBadgeProps) {
  return (
    <div className="flex items-center gap-3 bg-accent-muted border border-accent/20 rounded-xl px-4 py-3">
      <span className="text-2xl" role="img" aria-label={level.name}>
        {level.emoji}
      </span>
      <div>
        <div className="text-xs text-charcoal-500 uppercase tracking-wider font-medium">
          Level {level.number}
        </div>
        <div className="text-base font-semibold text-accent-light">
          {level.name}
        </div>
      </div>
    </div>
  );
}
