// ============================================================
// ➕ TaskForm — Add a new task
// ============================================================
// CONCEPTS USED:
// - useState: local form state (text, priority, category)
// - useRef: auto-focus the input on mount
// - useCallback: memoized submit handler
// - useTaskContext: dispatch ADD_TASK action
//
// KEY LEARNING — useRef for DOM access:
// inputRef.current is the actual <input> DOM element.
// We call .focus() on it to auto-focus when the form opens.
// This is the most common useRef use case.
// ============================================================

import { useState, useRef, useEffect, useCallback } from 'react'
import { useTaskContext } from '../../context/TaskContext'
import { CATEGORIES, PRIORITY_CONFIG } from '../../utils/helpers'
import Button from '../ui/Button'

function TaskForm({ onClose }) {
  // Local state for form fields — stays inside this component
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('general')

  const { dispatch } = useTaskContext()

  // useRef — get direct access to the input DOM element
  const inputRef = useRef(null)

  // useEffect — runs once after mount, focuses the input
  // This is the classic useRef + useEffect pattern for auto-focus
  useEffect(() => {
    inputRef.current?.focus()
  }, []) // empty array = run once on mount

  // useCallback — memoize the submit function
  // Without useCallback, a new function is created on every render.
  // With useCallback, React reuses the same function reference.
  // (Here the benefit is small, but it's good practice)
  const handleSubmit = useCallback(() => {
    if (!text.trim()) return

    dispatch({
      type: 'ADD_TASK',
      payload: { text: text.trim(), priority, category },
    })

    // Reset form
    setText('')
    setPriority('medium')
    setCategory('general')

    if (onClose) onClose()
  }, [text, priority, category, dispatch, onClose])

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
    if (e.key === 'Escape') onClose?.()
  }

  return (
    <div className="bg-white rounded-2xl border border-ink-200 p-5 shadow-sm animate-slide-in">
      <h3 className="font-display text-lg text-ink-800 mb-4">New Task</h3>

      {/* Task text input — ref attached here */}
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
        className="w-full text-sm bg-ink-50 border border-ink-200 rounded-xl px-4 py-3 text-ink-800 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-ink-400 mb-4"
      />

      {/* Priority selector */}
      <div className="mb-4">
        <p className="text-xs font-medium text-ink-500 mb-2 uppercase tracking-wide">Priority</p>
        <div className="flex gap-2">
          {Object.entries(PRIORITY_CONFIG).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setPriority(key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                priority === key
                  ? `${config.bg} ${config.color} ${config.border}`
                  : 'bg-ink-50 text-ink-400 border-ink-200 hover:bg-ink-100'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${config.dot}`} />
              {config.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category selector */}
      <div className="mb-5">
        <p className="text-xs font-medium text-ink-500 mb-2 uppercase tracking-wide">Category</p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                category === cat.value
                  ? 'bg-ink-800 text-ink-50 border-ink-800'
                  : 'bg-ink-50 text-ink-400 border-ink-200 hover:bg-ink-100'
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 justify-end">
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
        )}
        <Button
          variant="primary"
          size="sm"
          onClick={handleSubmit}
          disabled={!text.trim()}
        >
          Add Task
        </Button>
      </div>
    </div>
  )
}

export default TaskForm
