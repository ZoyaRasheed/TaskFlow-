// ============================================================
// 🔍 FilterBar — Search + Filter tabs
// ============================================================
// CONCEPTS:
// - useDebounce: delays search so we don't filter on every keystroke
// - useEffect: syncs debounced value → dispatches SET_SEARCH
// - useTaskContext: reads filter, dispatches SET_FILTER
//
// FLOW:
// User types → localSearch updates immediately (feels responsive)
//            → debouncedSearch updates after 300ms pause
//            → useEffect detects debouncedSearch change → dispatch
// ============================================================

import { useState, useEffect } from 'react'
import { useTaskContext } from '../../context/TaskContext'
import useDebounce from '../../hooks/useDebounce'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
]

function FilterBar() {
  const { filter, search, dispatch, stats } = useTaskContext()

  // Local state for the input — updates on every keystroke
  const [localSearch, setLocalSearch] = useState(search)

  // Debounced value — only updates after user stops typing for 300ms
  const debouncedSearch = useDebounce(localSearch, 300)

  // When debouncedSearch changes, dispatch to global state
  // This is the debounce pattern in action!
  useEffect(() => {
    dispatch({ type: 'SET_SEARCH', payload: debouncedSearch })
  }, [debouncedSearch]) // eslint-disable-line

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      {/* Search input */}
      <div className="relative flex-1">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={localSearch}
          onChange={e => setLocalSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-ink-200 rounded-xl text-ink-800 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-ink-400"
        />
        {localSearch && (
          <button
            onClick={() => { setLocalSearch(''); dispatch({ type: 'SET_SEARCH', payload: '' }) }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
          >
            ✕
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex bg-ink-100 rounded-xl p-1 gap-1 flex-shrink-0">
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => dispatch({ type: 'SET_FILTER', payload: f.value })}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === f.value
                ? 'bg-white text-ink-800 shadow-sm'
                : 'text-ink-500 hover:text-ink-700'
            }`}
          >
            {f.label}
            {f.value === 'active' && stats.active > 0 && (
              <span className="ml-1 text-xs bg-ink-200 text-ink-600 rounded-full px-1.5">
                {stats.active}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Clear completed */}
      {stats.completed > 0 && (
        <button
          onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
          className="text-xs text-ink-400 hover:text-rose-500 transition-colors whitespace-nowrap flex-shrink-0"
        >
          Clear {stats.completed} done
        </button>
      )}
    </div>
  )
}

export default FilterBar
