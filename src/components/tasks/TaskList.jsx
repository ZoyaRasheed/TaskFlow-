// ============================================================
// 📋 TaskList — Renders the filtered list of tasks
// ============================================================
// CONCEPTS:
// - Uses filteredTasks from context (already filtered + searched)
// - .map() to render each TaskItem
// - Conditional rendering for empty state
// ============================================================

import { useTaskContext } from '../../context/TaskContext'
import TaskItem from './TaskItem'
import EmptyState from '../ui/EmptyState'

function TaskList() {
  const { filteredTasks, filter, search } = useTaskContext()

  if (filteredTasks.length === 0) {
    if (search) {
      return (
        <EmptyState
          emoji="🔍"
          title="No tasks found"
          subtitle={`No results for "${search}". Try a different search.`}
        />
      )
    }
    if (filter === 'completed') {
      return (
        <EmptyState
          emoji="🌱"
          title="Nothing completed yet"
          subtitle="Check off some tasks to see them here."
        />
      )
    }
    return (
      <EmptyState
        emoji="✨"
        title="All clear!"
        subtitle="Add a task above to get started with your day."
      />
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {/* .map() — renders one TaskItem per task */}
      {filteredTasks.map(task => (
        // key prop is required for lists — React uses it to track changes
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}

export default TaskList
