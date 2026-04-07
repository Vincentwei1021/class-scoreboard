"use client";

import { useState, useRef, useCallback } from "react";
import type { Group } from "@/lib/types";

interface GroupCardProps {
  group: Group;
  rank: number;
  isLeader: boolean;
  isFullscreen: boolean;
  onScoreChange: (groupId: string, delta: number) => void;
}

export default function GroupCard({
  group,
  rank,
  isLeader,
  isFullscreen,
  onScoreChange,
}: GroupCardProps) {
  const [animClass, setAnimClass] = useState("");
  const [flashDelta, setFlashDelta] = useState<number | null>(null);
  const [customInput, setCustomInput] = useState("");
  const [showCustom, setShowCustom] = useState(false);
  const scoreRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  const triggerAnimation = useCallback((delta: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setAnimClass(delta > 0 ? "animate-score-up" : "animate-score-down");
    setFlashDelta(delta);
    timeoutRef.current = setTimeout(() => {
      setAnimClass("");
      setFlashDelta(null);
    }, 500);
  }, []);

  const handleScore = useCallback(
    (delta: number) => {
      onScoreChange(group.id, delta);
      triggerAnimation(delta);
    },
    [group.id, onScoreChange, triggerAnimation]
  );

  const handleCustomSubmit = useCallback(() => {
    const val = parseInt(customInput, 10);
    if (!isNaN(val) && val !== 0) {
      handleScore(val);
      setCustomInput("");
      setShowCustom(false);
    }
  }, [customInput, handleScore]);

  const btnBase =
    "score-btn relative font-bold rounded-xl transition-all select-none active:scale-92 cursor-pointer";

  return (
    <div
      className="group-card relative flex flex-col items-center rounded-2xl border-2 overflow-hidden transition-all duration-300"
      style={{
        borderColor: group.color,
        background: `linear-gradient(135deg, ${group.color}08 0%, ${group.color}15 100%)`,
        ["--glow-rgb" as string]: hexToRgb(group.color),
      }}
    >
      {/* Leader crown */}
      {isLeader && (
        <div className="absolute -top-1 -right-1 animate-crown-bounce z-10">
          <span className="text-3xl drop-shadow-lg" role="img" aria-label="领先">
            👑
          </span>
        </div>
      )}

      {/* Rank badge */}
      <div
        className="absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md"
        style={{ backgroundColor: group.color }}
      >
        {rank}
      </div>

      {/* Group name */}
      <div
        className="w-full text-center py-3 px-4 font-bold text-lg tracking-wide text-white"
        style={{ backgroundColor: group.color }}
      >
        {group.name}
      </div>

      {/* Score display */}
      <div className="flex-1 flex flex-col items-center justify-center py-4 px-4 relative">
        <div ref={scoreRef} className={`score-display ${animClass}`} style={{ color: group.color }}>
          {group.score}
        </div>

        {/* Flash delta indicator */}
        {flashDelta !== null && (
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-black text-4xl pointer-events-none ${
              flashDelta > 0 ? "animate-score-flash-up text-green-500" : "animate-score-flash-down text-red-500"
            }`}
          >
            {flashDelta > 0 ? `+${flashDelta}` : flashDelta}
          </div>
        )}

        <div className="text-sm text-gray-400 font-medium mt-1">分</div>
      </div>

      {/* Score buttons */}
      {!isFullscreen && (
        <div className="w-full px-3 pb-3 space-y-2">
          <div className="grid grid-cols-5 gap-1.5">
            <button
              onClick={() => handleScore(-2)}
              className={`${btnBase} py-2.5 text-sm bg-red-50 text-red-600 hover:bg-red-100 border border-red-200`}
            >
              -2
            </button>
            <button
              onClick={() => handleScore(-1)}
              className={`${btnBase} py-2.5 text-sm bg-red-50 text-red-600 hover:bg-red-100 border border-red-200`}
            >
              -1
            </button>
            <button
              onClick={() => handleScore(1)}
              className={`${btnBase} py-2.5 text-sm bg-green-50 text-green-600 hover:bg-green-100 border border-green-200`}
            >
              +1
            </button>
            <button
              onClick={() => handleScore(2)}
              className={`${btnBase} py-2.5 text-sm bg-green-50 text-green-600 hover:bg-green-100 border border-green-200`}
            >
              +2
            </button>
            <button
              onClick={() => handleScore(5)}
              className={`${btnBase} py-2.5 text-sm text-white hover:brightness-110 border-0`}
              style={{ backgroundColor: group.color }}
            >
              +5
            </button>
          </div>

          {/* Custom score toggle */}
          {showCustom ? (
            <div className="flex gap-1.5">
              <input
                type="number"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCustomSubmit()}
                placeholder="输入分数..."
                className="flex-1 px-3 py-2 text-sm border-2 rounded-xl outline-none focus:ring-2 focus:ring-offset-1 bg-white"
                style={{ borderColor: group.color, ["--tw-ring-color" as string]: group.color }}
                autoFocus
              />
              <button
                onClick={handleCustomSubmit}
                className={`${btnBase} px-4 py-2 text-sm text-white`}
                style={{ backgroundColor: group.color }}
              >
                确定
              </button>
              <button
                onClick={() => {
                  setShowCustom(false);
                  setCustomInput("");
                }}
                className={`${btnBase} px-3 py-2 text-sm bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200`}
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowCustom(true)}
              className="w-full py-3 min-h-[44px] text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-colors font-medium cursor-pointer"
            >
              自定义分数...
            </button>
          )}
        </div>
      )}

      {/* Fullscreen: simplified scoring */}
      {isFullscreen && (
        <div className="w-full px-4 pb-4">
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleScore(-1)}
              className={`${btnBase} py-3 text-lg bg-red-50 text-red-600 hover:bg-red-100 border border-red-200`}
            >
              -1
            </button>
            <button
              onClick={() => handleScore(1)}
              className={`${btnBase} py-3 text-lg bg-green-50 text-green-600 hover:bg-green-100 border border-green-200`}
            >
              +1
            </button>
            <button
              onClick={() => handleScore(5)}
              className={`${btnBase} py-3 text-lg text-white hover:brightness-110 border-0`}
              style={{ backgroundColor: group.color }}
            >
              +5
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : "0,0,0";
}
