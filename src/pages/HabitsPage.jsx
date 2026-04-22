import { useState, useCallback } from "react";
import { useHabitContext } from "../context/HabitContext";
import useTimer from "../hooks/useTimer";
import HabitCard from "../components/habits/HabitCard";
import HabitForm from "../components/habits/HabitForm";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";

function HabitsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { habits, habitStats } = useHabitContext();

  const timer = useTimer();

  const closeForm = useCallback(() => setIsFormOpen(false), []);

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-white rounded-2xl border border-ink-200 p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display text-lg text-ink-800">Focus Timer</h2>
            <p className="text-xs text-ink-400">
              Track your deep work sessions
            </p>
          </div>
          <div
            className={`font-mono text-3xl font-bold transition-colors ${
              timer.isRunning ? "text-leaf-500" : "text-ink-300"
            }`}
          >
            {timer.formatted}
          </div>
        </div>

        <div className="flex gap-2">
          {!timer.isRunning ? (
            <Button variant="success" size="sm" onClick={timer.start}>
              ▶ Start
            </Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={timer.stop}>
              ⏸ Pause
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={timer.reset}>
            ↺ Reset
          </Button>
          {timer.seconds > 0 && !timer.isRunning && (
            <span className="text-xs text-ink-400 self-center ml-1">
              Session saved: {timer.formatted}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg text-ink-800">Daily Habits</h2>
          <p className="text-xs text-ink-400">
            {habitStats.completedToday} of {habitStats.total} done today
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setIsFormOpen(true)}>
          + New Habit
        </Button>
      </div>

      {isFormOpen && <HabitForm onClose={closeForm} />}

      {habits.length === 0 ? (
        <EmptyState
          emoji="🌱"
          title="No habits yet"
          subtitle="Add your first daily habit to start building streaks."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {habits.map((habit) => (
            <HabitCard key={habit.id} habit={habit} />
          ))}
        </div>
      )}

      {habitStats.longestStreak > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
          <p className="text-xs text-amber-600 font-medium uppercase tracking-wide mb-1">
            Best streak ever
          </p>
          <p className="font-display text-2xl text-amber-600">
            🔥 {habitStats.longestStreak} days
          </p>
        </div>
      )}
    </div>
  );
}

export default HabitsPage;
