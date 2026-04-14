import { useState } from "react";
import { useHabits } from "./hooks/useHabits";
import Dashboard from "./components/Dashboard";
import HabitCard from "./components/HabitCard";
import AddHabitModal from "./components/AddHabitModal";
import GarminWatch from "./components/GarminWatch";

export default function App() {
  const { habits, addHabit, deleteHabit, toggleToday } = useHabits();
  const [showModal, setShowModal] = useState(false);

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(135deg, #ff0000 0%, #ff7700 16%, #ffee00 33%, #00cc00 50%, #0000ff 66%, #8b00ff 83%, #ff0099 100%)",
      }}
    >
      {/* Frosted content layer */}
      <div className="min-h-screen" style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(2px)" }}>
        <div className="max-w-3xl mx-auto px-4 py-8">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight" style={{ color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
                Habit Tracker
              </h1>
              <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.8)" }}>
                Build streaks, build yourself.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <GarminWatch />
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-md"
                style={{ background: "rgba(0,0,0,0.55)", color: "#fff", backdropFilter: "blur(6px)" }}
              >
                <span className="text-lg leading-none">+</span>
                Add Habit
              </button>
            </div>
          </div>

          {/* Dashboard stats */}
          <Dashboard habits={habits} />

          {/* Habit grid */}
          {habits.length === 0 ? (
            <div className="text-center py-16" style={{ color: "rgba(255,255,255,0.9)" }}>
              <div className="text-5xl mb-4">🌱</div>
              <p className="text-lg font-medium">No habits yet</p>
              <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.7)" }}>
                Add your first habit to get started.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {habits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggle={toggleToday}
                  onDelete={deleteHabit}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <AddHabitModal
          onAdd={addHabit}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
