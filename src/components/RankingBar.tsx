"use client";

import type { Group } from "@/lib/types";

interface RankingBarProps {
  groups: Group[];
}

export default function RankingBar({ groups }: RankingBarProps) {
  const maxScore = Math.max(...groups.map((g) => g.score), 1);
  const sorted = [...groups].sort((a, b) => b.score - a.score);
  const leader = sorted[0];

  return (
    <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-gray-600 tracking-wide">实时排名</h2>
        <span className="text-xs text-gray-400">
          最高分: {maxScore > 0 ? leader.score : 0}
        </span>
      </div>

      <div className="space-y-2">
        {sorted.map((group, index) => {
          const pct = maxScore > 0 ? (group.score / maxScore) * 100 : 0;
          const isLeading = index === 0 && group.score > 0;

          return (
            <div key={group.id} className="flex items-center gap-3">
              {/* Rank number */}
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ backgroundColor: group.color }}
              >
                {index + 1}
              </span>

              {/* Name */}
              <span className="w-16 text-sm font-semibold text-gray-700 truncate shrink-0">
                {group.name}
              </span>

              {/* Bar */}
              <div className="flex-1 h-7 bg-gray-100 rounded-full overflow-hidden relative">
                <div
                  className="ranking-bar h-full rounded-full flex items-center justify-end pr-2.5"
                  style={{
                    width: `${Math.max(pct, 2)}%`,
                    backgroundColor: group.color,
                    minWidth: group.score > 0 ? "2.5rem" : "0.5rem",
                  }}
                >
                  {group.score > 0 && (
                    <span className="text-xs font-bold text-white drop-shadow-sm">
                      {group.score}
                    </span>
                  )}
                </div>
                {isLeading && (
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-sm">
                    👑
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
