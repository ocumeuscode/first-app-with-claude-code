/**
 * Calculate the current streak for a habit.
 * Counts consecutive days ending today (or yesterday if today is not completed).
 * @param {string[]} completions - Array of ISO date strings "YYYY-MM-DD"
 * @returns {number} streak count
 */
export function calculateStreak(completions) {
  if (!completions || completions.length === 0) return 0;

  const today = getLocalDateString(new Date());
  const sorted = [...new Set(completions)].sort().reverse();

  let streak = 0;
  let cursor = new Date(today);

  // If today is not done, start counting from yesterday
  if (!completions.includes(today)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  for (const dateStr of sorted) {
    const cursorStr = getLocalDateString(cursor);
    if (dateStr === cursorStr) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (dateStr < cursorStr) {
      break;
    }
  }

  return streak;
}

/**
 * Returns today's date as "YYYY-MM-DD" in local time.
 */
export function getLocalDateString(date) {
  const d = date || new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
