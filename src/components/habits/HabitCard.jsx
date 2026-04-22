// ============================================================
// 🌿 HabitCard — Single habit with streak display
// ============================================================
// CONCEPTS:
// - memo(): prevents re-render if this habit's data didn't change
// - useCallback(): stable toggle handler reference
// - Streak display with fire emoji logic
// ============================================================

import { memo, useCallback } from 'react'
import { useHabitContext } from '../../context/HabitContext'

const HabitCard = memo(function HabitCard({ habit }) {
  const { dispatch } = useHabitContext()

  const handleToggle = useCallback(() => {
    dispatch({ type: 'TOGGLE_HABIT_TODAY', payload: habit.id })
  }, [dispatch, habit.id])

  const handleDelete = useCallback(() => {
    dispatch({ type: 'DELETE_HABIT', payload: habit.id })
  }, [dispatch, habit.id])

  // Determine streak flame level
  const flameLevel = habit.streak >= 7 ? '🔥' : habit.streak >= 3 ? '✨' : '⚡'

  return (
    <div className={`group relative bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
      habit.checkedToday
        ? 'border-leaf-400 shadow-sm'
        : 'border-ink-200 hover:border-ink-300 hover:shadow-sm'
    }`}>
      {/* Top color accent bar */}
      <div className={`h-1 w-full transition-all duration-300 ${habit.checkedToday ? 'bg-leaf-500' : 'bg-ink-200'}`} />

      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{habit.emoji}</span>
            <div>
              <h3 className={`text-sm font-semibold leading-tight ${habit.checkedToday ? 'text-leaf-600' : 'text-ink-800'}`}>
                {habit.name}
              </h3>
              <p className="text-xs text-ink-400">{habit.totalCheckins} total check-ins</p>
            </div>
          </div>

          {/* Delete button */}
          <button
            onClick={handleDelete}
            className="opacity-0 group-hover:opacity-100 p-1 rounded text-ink-300 hover:text-rose-400 transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Streak row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <span className="text-lg">{habit.streak > 0 ? flameLevel : '💤'}</span>
            <div>
              <span className="text-lg font-bold font-mono text-ink-800">{habit.streak}</span>
              <span className="text-xs text-ink-400 ml-1">day streak</span>
            </div>
          </div>
          {habit.bestStreak > 0 && (
            <div className="text-right">
              <p className="text-xs text-ink-400">Best</p>
              <p className="text-xs font-semibold text-ink-600 font-mono">{habit.bestStreak}d</p>
            </div>
          )}
        </div>

        {/* Check-in button */}
        <button
          onClick={handleToggle}
          className={`w-full py-2 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95 ${
            habit.checkedToday
              ? 'bg-leaf-500 text-white shadow-sm'
              : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
          }`}
        >
          {habit.checkedToday ? '✓ Done today!' : 'Mark done'}
        </button>
      </div>
    </div>
  )
})

export default HabitCard
