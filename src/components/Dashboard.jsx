import { calculateStreak, getLocalDateString } from "../utils/streaks";

export default function Dashboard({ habits }) {
  const today = getLocalDateString(new Date());
  const completedToday = habits.filter((h) => h.completions.includes(today)).length;
  const bestStreak = habits.reduce((max, h) => Math.max(max, calculateStreak(h.completions)), 0);

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <StatCard
        label="Total Habits"
        value={habits.length}
        icon="📋"
        sub="tracked"
      />
      <StatCard
        label="Done Today"
        value={`${completedToday} / ${habits.length}`}
        icon="✅"
        sub="completed"
      />
      <StatCard
        label="Best Streak"
        value={bestStreak}
        icon="🔥"
        sub={bestStreak === 1 ? "day" : "days"}
      />
    </div>
  );
}

function StatCard({ label, value, icon, sub }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col items-center gap-1">
      <span className="text-2xl">{icon}</span>
      <span className="text-2xl font-bold text-gray-800">{value}</span>
      <span className="text-xs text-gray-400 uppercase tracking-wide">{label}</span>
      <span className="text-xs text-gray-400">{sub}</span>
    </div>
  );
}
