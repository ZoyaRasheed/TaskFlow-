import { useState, useCallback } from 'react'
import { useTaskContext } from '../context/TaskContext'
import TaskForm from '../components/tasks/TaskForm'
import TaskList from '../components/tasks/TaskList'
import FilterBar from '../components/tasks/FilterBar'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'

function TasksPage() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const { stats } = useTaskContext()

  
  const openForm = useCallback(() => setIsFormOpen(true), [])
  const closeForm = useCallback(() => setIsFormOpen(false), [])

  return (
    <div className="flex flex-col gap-5">
      {isFormOpen ? (
        <TaskForm onClose={closeForm} />
      ) : (
        <button
          onClick={openForm}
          className="w-full bg-white border-2 border-dashed border-ink-200 rounded-2xl p-4 text-ink-400 hover:border-ink-400 hover:text-ink-600 hover:bg-ink-50 transition-all flex items-center gap-2 text-sm font-medium"
        >
          <span className="text-xl">+</span>
          Add a new task...
        </button>
      )}

      {stats.total > 0 && <FilterBar />}

      <TaskList />
    </div>
  )
}

export default TasksPage
