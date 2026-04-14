import { useState } from "react";
import { calculateStreak, getLocalDateString } from "../utils/streaks";

const COLOR_MAP = {
  blue: { bg: "bg-blue-500", light: "bg-blue-50", border: "border-blue-200", text: "text-blue-600" },
  green: { bg: "bg-green-500", light: "bg-green-50", border: "border-green-200", text: "text-green-600" },
  purple: { bg: "bg-purple-500", light: "bg-purple-50", border: "border-purple-200", text: "text-purple-600" },
  red: { bg: "bg-red-500", light: "bg-red-50", border: "border-red-200", text: "text-red-600" },
  orange: { bg: "bg-orange-500", light: "bg-orange-50", border: "border-orange-200", text: "text-orange-600" },
  pink: { bg: "bg-pink-500", light: "bg-pink-50", border: "border-pink-200", text: "text-pink-600" },
};

export default function HabitCard({ habit, onToggle, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const today = getLocalDateString(new Date());
  const isDoneToday = habit.completions.includes(today);
  const streak = calculateStreak(habit.completions);
  const colors = COLOR_MAP[habit.color] || COLOR_MAP.blue;

  return (
    <div className={`bg-white rounded-2xl shadow-sm border ${colors.border} p-5 flex flex-col gap-4 relative`}>
      {/* Emoji + name */}
      <div className="flex items-center gap-3">
        <span className="text-2xl flex-shrink-0">{habit.emoji || "⭐"}</span>
        <h3 className="font-semibold text-gray-800 text-base flex-1 truncate">{habit.name}</h3>
        {confirmDelete ? (
          <div className="flex gap-1">
            <button
              onClick={() => onDelete(habit.id)}
              className="text-xs text-red-600 font-medium hover:underline"
            >
              Confirm
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs text-gray-400 hover:underline"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
            title="Delete habit"
          >
            ×
          </button>
        )}
      </div>

      {/* Streak */}
      <div className="flex items-center gap-2">
        <span className="text-xl">🔥</span>
        <span className="text-2xl font-bold text-gray-800">{streak}</span>
        <span className="text-sm text-gray-400">{streak === 1 ? "day streak" : "day streak"}</span>
      </div>

      {/* Toggle button */}
      <button
        onClick={() => onToggle(habit.id)}
        className={`w-full py-2 rounded-xl text-sm font-semibold transition-all ${
          isDoneToday
            ? `${colors.light} ${colors.text} border ${colors.border}`
            : "bg-gray-800 text-white hover:bg-gray-700"
        }`}
      >
        {isDoneToday ? "✓ Done today" : "Mark as done"}
      </button>
    </div>
  );
}
