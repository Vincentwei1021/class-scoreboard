"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import type { Group } from "@/lib/types";
import { createDefaultGroups } from "@/lib/types";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { playDing, playBuzz, playCelebration } from "@/lib/sounds";
import GroupCard from "./GroupCard";
import RankingBar from "./RankingBar";
import SetupPanel from "./SetupPanel";

export default function Scoreboard() {
  const [groups, setGroups] = useLocalStorage<Group[]>(
    "scoreboard-groups",
    createDefaultGroups(4)
  );
  const [showSetup, setShowSetup] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showEndCelebration, setShowEndCelebration] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prevScoresRef = useRef<Map<string, number>>(new Map());

  // Track previous scores for milestone detection
  useEffect(() => {
    groups.forEach((g) => {
      prevScoresRef.current.set(g.id, g.score);
    });
  }, [groups]);

  const fireConfettiAt = useCallback((x: number, y: number) => {
    confetti({
      particleCount: 60,
      spread: 55,
      origin: { x, y },
      colors: ["#FF6B35", "#F7C948", "#EF4444", "#3B82F6", "#22C55E", "#A855F7"],
      ticks: 120,
      gravity: 1.2,
      scalar: 1.1,
    });
  }, []);

  const fireBigCelebration = useCallback(() => {
    playCelebration();
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#FF6B35", "#F7C948", "#EF4444", "#3B82F6", "#22C55E"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#FF6B35", "#F7C948", "#EF4444", "#3B82F6", "#22C55E"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  const handleScoreChange = useCallback(
    (groupId: string, delta: number) => {
      if (delta > 0) {
        playDing();
      } else {
        playBuzz();
      }

      setGroups((prev) => {
        const updated = prev.map((g) =>
          g.id === groupId ? { ...g, score: g.id === groupId ? g.score + delta : g.score } : g
        );

        // Check milestone (every 10 points on positive score change)
        if (delta > 0) {
          const group = updated.find((g) => g.id === groupId);
          const prevScore = prevScoresRef.current.get(groupId) ?? 0;
          if (group && Math.floor(group.score / 10) > Math.floor(prevScore / 10)) {
            setTimeout(() => fireConfettiAt(0.5, 0.5), 100);
            playCelebration();
          }
        }

        return updated;
      });
    },
    [setGroups, fireConfettiAt]
  );

  const handleEnd = useCallback(() => {
    setShowEndCelebration(true);
    fireBigCelebration();
    setTimeout(() => setShowEndCelebration(false), 4000);
  }, [fireBigCelebration]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  // Listen for fullscreen exit via Escape
  useEffect(() => {
    const handler = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  // Compute rankings
  const sorted = [...groups].sort((a, b) => b.score - a.score);
  const leader = sorted[0];
  const rankMap = new Map<string, number>();
  sorted.forEach((g, i) => rankMap.set(g.id, i + 1));

  // Grid columns based on group count
  const gridCols =
    groups.length <= 2
      ? "grid-cols-1 sm:grid-cols-2"
      : groups.length <= 4
      ? "grid-cols-2 lg:grid-cols-4"
      : groups.length <= 6
      ? "grid-cols-2 lg:grid-cols-3"
      : "grid-cols-2 lg:grid-cols-4";

  return (
    <div
      ref={containerRef}
      className={`flex-1 flex flex-col ${
        isFullscreen ? "fullscreen-mode bg-gradient-to-br from-gray-50 to-orange-50/30" : ""
      }`}
    >
      {/* Header */}
      <header className="w-full bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-orange-200">
              分
            </div>
            <div>
              <h1 className="text-lg font-black text-gray-800 leading-tight">课堂计分板</h1>
              {!isFullscreen && (
                <p className="text-xs text-gray-400">小组竞赛积分工具</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fireBigCelebration}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white text-sm font-bold shadow-md shadow-orange-200 hover:shadow-lg hover:scale-105 transition-all cursor-pointer"
            >
              🎉 庆祝
            </button>
            <button
              onClick={handleEnd}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-red-400 to-pink-500 text-white text-sm font-bold shadow-md shadow-red-200 hover:shadow-lg hover:scale-105 transition-all cursor-pointer"
            >
              🏆 结束
            </button>
            <button
              onClick={toggleFullscreen}
              className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold transition-all cursor-pointer"
            >
              {isFullscreen ? "退出全屏" : "全屏模式"}
            </button>
            {!isFullscreen && (
              <button
                onClick={() => setShowSetup(true)}
                className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold transition-all cursor-pointer"
              >
                ⚙ 设置
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-4 flex flex-col gap-4">
        {/* Ranking bar */}
        <RankingBar groups={groups} />

        {/* Group cards grid */}
        <div className={`grid ${gridCols} gap-4 flex-1`}>
          {groups.map((group, i) => (
            <div
              key={group.id}
              className="animate-slide-in"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <GroupCard
                group={group}
                rank={rankMap.get(group.id) ?? i + 1}
                isLeader={leader.id === group.id && group.score > 0}
                isFullscreen={isFullscreen}
                onScoreChange={handleScoreChange}
              />
            </div>
          ))}
        </div>
      </main>

      {/* Setup panel */}
      {showSetup && (
        <SetupPanel
          groups={groups}
          onUpdateGroups={setGroups}
          onClose={() => setShowSetup(false)}
        />
      )}

      {/* End celebration overlay */}
      {showEndCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm pointer-events-none">
          <div className="text-center animate-slide-in">
            <div className="text-8xl mb-4">🏆</div>
            <div className="text-4xl font-black text-white drop-shadow-lg mb-2">
              恭喜！
            </div>
            <div
              className="text-5xl font-black drop-shadow-lg"
              style={{ color: leader.color }}
            >
              {leader.name} 获胜！
            </div>
            <div className="text-6xl font-black text-white drop-shadow-lg mt-2">
              {leader.score} 分
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
