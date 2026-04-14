import { useState, useEffect } from "react";
import { getLocalDateString } from "../utils/streaks";

const STORAGE_KEY = "habit-tracker-habits";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useHabits() {
  const [habits, setHabits] = useState(loadFromStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  function addHabit(name, color, emoji) {
    const newHabit = {
      id: crypto.randomUUID(),
      name: name.trim(),
      color,
      emoji: emoji || "⭐",
      createdAt: getLocalDateString(new Date()),
      completions: [],
    };
    setHabits((prev) => [...prev, newHabit]);
  }

  function deleteHabit(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  function toggleToday(id) {
    const today = getLocalDateString(new Date());
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const alreadyDone = h.completions.includes(today);
        return {
          ...h,
          completions: alreadyDone
            ? h.completions.filter((d) => d !== today)
            : [...h.completions, today],
        };
      })
    );
  }

  return { habits, addHabit, deleteHabit, toggleToday };
}
