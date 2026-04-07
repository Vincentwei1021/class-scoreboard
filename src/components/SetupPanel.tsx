"use client";

import { useState } from "react";
import type { Group } from "@/lib/types";
import { COLOR_HEX, DEFAULT_GROUP_NAMES } from "@/lib/types";

interface SetupPanelProps {
  groups: Group[];
  onUpdateGroups: (groups: Group[]) => void;
  onClose: () => void;
}

export default function SetupPanel({ groups, onUpdateGroups, onClose }: SetupPanelProps) {
  const [groupCount, setGroupCount] = useState(groups.length);
  const [editGroups, setEditGroups] = useState<Group[]>([...groups]);

  const handleCountChange = (count: number) => {
    setGroupCount(count);
    const updated = Array.from({ length: count }, (_, i) =>
      editGroups[i] || {
        id: `group-${i}`,
        name: DEFAULT_GROUP_NAMES[i],
        color: COLOR_HEX[i],
        score: 0,
      }
    );
    setEditGroups(updated);
  };

  const handleNameChange = (index: number, name: string) => {
    const updated = [...editGroups];
    updated[index] = { ...updated[index], name };
    setEditGroups(updated);
  };

  const handleColorChange = (index: number, color: string) => {
    const updated = [...editGroups];
    updated[index] = { ...updated[index], color };
    setEditGroups(updated);
  };

  const handleSave = () => {
    onUpdateGroups(editGroups);
    onClose();
  };

  const handleReset = () => {
    const reset = editGroups.map((g) => ({ ...g, score: 0 }));
    setEditGroups(reset);
    onUpdateGroups(reset);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">设置小组</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Group count */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-600 mb-2">
              小组数量
            </label>
            <div className="flex gap-2 flex-wrap">
              {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                <button
                  key={n}
                  onClick={() => handleCountChange(n)}
                  className={`w-11 h-11 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                    groupCount === n
                      ? "bg-orange-500 text-white shadow-md shadow-orange-200 scale-105"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Group configs */}
          <div className="space-y-3 mb-6">
            {editGroups.map((group, i) => (
              <div key={group.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                {/* Color picker */}
                <div className="relative shrink-0">
                  <div
                    className="w-9 h-9 rounded-lg border-2 border-white shadow-md cursor-pointer"
                    style={{ backgroundColor: group.color }}
                  />
                  <input
                    type="color"
                    value={group.color}
                    onChange={(e) => handleColorChange(i, e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>

                {/* Name input */}
                <input
                  type="text"
                  value={group.name}
                  onChange={(e) => handleNameChange(i, e.target.value)}
                  className="flex-1 px-3 py-2 text-sm font-medium bg-white border border-gray-200 rounded-xl outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                  maxLength={12}
                />

                {/* Quick color swatches */}
                <div className="flex gap-1 shrink-0">
                  {COLOR_HEX.slice(0, 4).map((c) => (
                    <button
                      key={c}
                      onClick={() => handleColorChange(i, c)}
                      className={`w-5 h-5 rounded-full border-2 transition-transform hover:scale-125 cursor-pointer ${
                        group.color === c ? "border-gray-800 scale-110" : "border-white shadow-sm"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="flex-1 py-3 px-4 rounded-xl border-2 border-red-200 text-red-500 font-bold text-sm hover:bg-red-50 transition-all cursor-pointer"
            >
              重置分数
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-3 px-4 rounded-xl bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 shadow-lg shadow-orange-200 transition-all cursor-pointer"
            >
              保存设置
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
