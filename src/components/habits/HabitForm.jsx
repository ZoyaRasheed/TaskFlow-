// ============================================================
// 🌱 HabitForm — Add a new habit
// ============================================================

import { useState, useRef, useEffect } from 'react'
import { useHabitContext } from '../../context/HabitContext'
import { HABIT_EMOJIS } from '../../utils/helpers'
import Button from '../ui/Button'

function HabitForm({ onClose }) {
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('⭐')
  const { dispatch } = useHabitContext()
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = () => {
    if (!name.trim()) return
    dispatch({
      type: 'ADD_HABIT',
      payload: { name: name.trim(), emoji },
    })
    onClose?.()
  }

  return (
    <div className="bg-white rounded-2xl border border-ink-200 p-5 shadow-sm animate-slide-in">
      <h3 className="font-display text-lg text-ink-800 mb-4">New Habit</h3>

      <input
        ref={inputRef}
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); if (e.key === 'Escape') onClose?.() }}
        placeholder="e.g. Drink 8 glasses of water"
        className="w-full text-sm bg-ink-50 border border-ink-200 rounded-xl px-4 py-3 text-ink-800 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-ink-400 mb-4"
      />

      <p className="text-xs font-medium text-ink-500 mb-2 uppercase tracking-wide">Pick an emoji</p>
      <div className="flex flex-wrap gap-2 mb-5">
        {HABIT_EMOJIS.map(e => (
          <button
            key={e}
            onClick={() => setEmoji(e)}
            className={`w-9 h-9 rounded-xl text-xl flex items-center justify-center transition-all ${
              emoji === e ? 'bg-ink-800 ring-2 ring-ink-400 scale-110' : 'bg-ink-100 hover:bg-ink-200'
            }`}
          >
            {e}
          </button>
        ))}
      </div>

      <div className="flex gap-2 justify-end">
        {onClose && <Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button>}
        <Button variant="success" size="sm" onClick={handleSubmit} disabled={!name.trim()}>
          Add Habit
        </Button>
      </div>
    </div>
  )
}

export default HabitForm
