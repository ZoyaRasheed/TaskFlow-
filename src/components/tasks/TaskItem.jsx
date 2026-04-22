// ============================================================
// ✅ TaskItem — Single task row
// ============================================================
// CONCEPTS:
// - useState: local editing state (isEditing, editText)
// - useRef: focus edit input when editing starts
// - useCallback: memoized handlers
// - dispatch: sends actions to global reducer
//
// This component is "smart" — it knows how to edit itself,
// but delegates actual state updates to the global context.
// ============================================================

import { useState, useRef, useEffect, useCallback, memo } from 'react'
import { useTaskContext } from '../../context/TaskContext'
import { PRIORITY_CONFIG, CATEGORIES, formatDate } from '../../utils/helpers'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

// memo() — wraps component to avoid re-renders when props haven't changed.
// Without memo: every TaskItem re-renders when ANY task changes (wasteful!).
// With memo: TaskItem only re-renders when ITS task prop changes.
// This is the component-level equivalent of useMemo.
const TaskItem = memo(function TaskItem({ task }) {
  const { dispatch } = useTaskContext()

  // Local state — only this component needs to know if IT is being edited
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)
  const [editPriority, setEditPriority] = useState(task.priority)

  const editInputRef = useRef(null)

  // When editing mode turns on → focus the input
  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus()
      editInputRef.current?.select() // select all text
    }
  }, [isEditing])

  const handleToggle = useCallback(() => {
    dispatch({ type: 'TOGGLE_TASK', payload: task.id })
  }, [dispatch, task.id])

  const handleDelete = useCallback(() => {
    dispatch({ type: 'DELETE_TASK', payload: task.id })
  }, [dispatch, task.id])

  const handleSaveEdit = useCallback(() => {
    if (!editText.trim()) return
    dispatch({
      type: 'EDIT_TASK',
      payload: { id: task.id, text: editText.trim(), priority: editPriority, category: task.category },
    })
    setIsEditing(false)
  }, [dispatch, task.id, task.category, editText, editPriority])

  const handleCancelEdit = () => {
    setEditText(task.text)
    setEditPriority(task.priority)
    setIsEditing(false)
  }

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') handleSaveEdit()
    if (e.key === 'Escape') handleCancelEdit()
  }

  const priorityConfig = PRIORITY_CONFIG[task.priority]
  const categoryConfig = CATEGORIES.find(c => c.value === task.category)

  return (
    <div className={`group bg-white rounded-xl border transition-all duration-200 animate-slide-in ${
      task.completed
        ? 'border-ink-100 opacity-70'
        : 'border-ink-200 hover:border-ink-300 hover:shadow-sm'
    }`}>
      <div className="flex items-start gap-3 p-4">

        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            task.completed
              ? 'bg-leaf-500 border-leaf-500'
              : 'border-ink-300 hover:border-leaf-500'
          }`}
        >
          {task.completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            // Edit mode
            <div>
              <input
                ref={editInputRef}
                value={editText}
                onChange={e => setEditText(e.target.value)}
                onKeyDown={handleEditKeyDown}
                className="w-full text-sm bg-ink-50 border border-ink-300 rounded-lg px-3 py-1.5 text-ink-800 focus:outline-none focus:ring-2 focus:ring-ink-400 mb-2"
              />
              {/* Priority edit */}
              <div className="flex gap-1.5 mb-2">
                {Object.entries(PRIORITY_CONFIG).map(([key, config]) => (
                  <button
                    key={key}
                    onClick={() => setEditPriority(key)}
                    className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border transition-all ${
                      editPriority === key
                        ? `${config.bg} ${config.color} ${config.border}`
                        : 'bg-ink-50 text-ink-400 border-ink-200'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                    {config.label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="primary" onClick={handleSaveEdit}>Save</Button>
                <Button size="sm" variant="ghost" onClick={handleCancelEdit}>Cancel</Button>
              </div>
            </div>
          ) : (
            // View mode
            <div>
              <p className={`text-sm text-ink-800 leading-snug mb-1.5 ${task.completed ? 'line-through text-ink-400' : ''}`}>
                {task.text}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {/* Priority badge */}
                <Badge className={`${priorityConfig.bg} ${priorityConfig.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${priorityConfig.dot}`} />
                  {priorityConfig.label}
                </Badge>
                {/* Category badge */}
                <Badge className="bg-ink-100 text-ink-500">
                  {categoryConfig?.emoji} {categoryConfig?.label}
                </Badge>
                {/* Date */}
                <span className="text-xs text-ink-400">
                  {task.completed ? `✓ ${formatDate(task.completedAt)}` : formatDate(task.createdAt)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Action buttons — visible on hover */}
        {!isEditing && (
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 rounded-lg text-ink-400 hover:text-ink-700 hover:bg-ink-100 transition-all"
              title="Edit task"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              className="p-1.5 rounded-lg text-ink-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
              title="Delete task"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
})

export default TaskItem
