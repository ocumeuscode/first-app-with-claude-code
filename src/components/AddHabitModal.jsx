import { useState } from "react";

const COLORS = [
  { name: "blue", bg: "bg-blue-500" },
  { name: "green", bg: "bg-green-500" },
  { name: "purple", bg: "bg-purple-500" },
  { name: "red", bg: "bg-red-500" },
  { name: "orange", bg: "bg-orange-500" },
  { name: "pink", bg: "bg-pink-500" },
];

const EMOJIS = [
  { emoji: "📚", label: "Reading" },
  { emoji: "🏃", label: "Running" },
  { emoji: "💪", label: "Workout" },
  { emoji: "🧘", label: "Meditation" },
  { emoji: "💧", label: "Hydration" },
  { emoji: "🥗", label: "Healthy eating" },
  { emoji: "😴", label: "Sleep" },
  { emoji: "✍️", label: "Writing" },
  { emoji: "🎨", label: "Creative" },
  { emoji: "🎵", label: "Music" },
  { emoji: "🌿", label: "Nature" },
  { emoji: "🧹", label: "Cleaning" },
  { emoji: "💻", label: "Coding" },
  { emoji: "🗣️", label: "Language" },
  { emoji: "🙏", label: "Gratitude" },
  { emoji: "⭐", label: "Other" },
];

export default function AddHabitModal({ onAdd, onClose }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("blue");
  const [emoji, setEmoji] = useState("⭐");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name, color, emoji);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">New Habit</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">Habit name</label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Exercise, Read, Meditate"
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gray-300 text-gray-800"
              maxLength={50}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">Icon</label>
            <div className="grid grid-cols-8 gap-1">
              {EMOJIS.map((e) => (
                <button
                  key={e.emoji}
                  type="button"
                  title={e.label}
                  onClick={() => setEmoji(e.emoji)}
                  className={`text-xl p-1.5 rounded-lg transition-all ${
                    emoji === e.emoji
                      ? "bg-gray-100 ring-2 ring-gray-400 scale-110"
                      : "hover:bg-gray-50 hover:scale-110"
                  }`}
                >
                  {e.emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">Color</label>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  className={`w-8 h-8 rounded-full ${c.bg} transition-transform ${
                    color === c.name ? "scale-125 ring-2 ring-offset-2 ring-gray-400" : "hover:scale-110"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            className="bg-gray-800 text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Add Habit
          </button>
        </form>
      </div>
    </div>
  );
}
