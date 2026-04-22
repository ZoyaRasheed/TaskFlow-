// ============================================================
// 🗂️ Header — App header with greeting and stats
// ============================================================

import { useMemo } from 'react'
import { useTaskContext } from '../../context/TaskContext'
import { useHabitContext } from '../../context/HabitContext'
import { getGreeting, getTodayLabel } from '../../utils/helpers'
import ProgressBar from '../ui/ProgressBar'

function Header({ activePage, setActivePage }) {
  const { stats } = useTaskContext()
  const { habitStats } = useHabitContext()

  // useMemo — getGreeting() and getTodayLabel() only need to run once
  const greeting = useMemo(() => getGreeting(), [])
  const todayLabel = useMemo(() => getTodayLabel(), [])

  return (
    <header className="bg-white border-b border-ink-200 sticky top-0 z-20">
      <div className="max-w-3xl mx-auto px-4 py-4">
        {/* Top row */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h1 className="font-display text-2xl text-ink-800">{greeting} 👋</h1>
            <p className="text-xs text-ink-400 mt-0.5">{todayLabel}</p>
          </div>

          {/* Quick stats */}
          <div className="flex gap-3 text-right">
            <div>
              <p className="text-xl font-bold font-mono text-ink-800">{stats.active}</p>
              <p className="text-xs text-ink-400">tasks left</p>
            </div>
            <div className="w-px bg-ink-200" />
            <div>
              <p className="text-xl font-bold font-mono text-leaf-500">{habitStats.completedToday}/{habitStats.total}</p>
              <p className="text-xs text-ink-400">habits done</p>
            </div>
          </div>
        </div>

        {/* Task completion progress */}
        {stats.total > 0 && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-ink-400 mb-1">
              <span>Task completion</span>
              <span>{stats.completionRate}%</span>
            </div>
            <ProgressBar value={stats.completed} max={stats.total} />
          </div>
        )}

        {/* Nav tabs */}
        <nav className="flex gap-1">
          {[
            { id: 'tasks', label: '✅ Tasks' },
            { id: 'habits', label: '🌿 Habits' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActivePage(tab.id)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activePage === tab.id
                  ? 'bg-ink-800 text-ink-50'
                  : 'text-ink-500 hover:text-ink-800 hover:bg-ink-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
