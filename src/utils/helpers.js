export function formatDate(isoString) {
  if (!isoString) return ''
  const date = new Date(isoString)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export const PRIORITY_CONFIG = {
  high: {
    label: 'High',
    color: 'text-rose-500',
    bg: 'bg-rose-100',
    border: 'border-rose-300',
    dot: 'bg-rose-500',
  },
  medium: {
    label: 'Medium',
    color: 'text-amber-500',
    bg: 'bg-amber-100',
    border: 'border-amber-300',
    dot: 'bg-amber-400',
  },
  low: {
    label: 'Low',
    color: 'text-leaf-500',
    bg: 'bg-green-100',
    border: 'border-green-300',
    dot: 'bg-leaf-500',
  },
}

export const CATEGORIES = [
  { value: 'general', label: 'General', emoji: '📋' },
  { value: 'work', label: 'Work', emoji: '💼' },
  { value: 'personal', label: 'Personal', emoji: '🏠' },
  { value: 'health', label: 'Health', emoji: '❤️' },
  { value: 'learning', label: 'Learning', emoji: '📚' },
  { value: 'shopping', label: 'Shopping', emoji: '🛒' },
]

export const HABIT_EMOJIS = ['💧', '🏃', '📚', '🧘', '🥗', '😴', '💊', '✍️', '🎯', '🌱', '☕', '🎵']

export const HABIT_COLORS = [
  { name: 'leaf', bg: 'bg-green-100', text: 'text-green-700', ring: 'ring-green-400' },
  { name: 'blue', bg: 'bg-blue-100', text: 'text-blue-700', ring: 'ring-blue-400' },
  { name: 'purple', bg: 'bg-purple-100', text: 'text-purple-700', ring: 'ring-purple-400' },
  { name: 'orange', bg: 'bg-orange-100', text: 'text-orange-700', ring: 'ring-orange-400' },
  { name: 'pink', bg: 'bg-pink-100', text: 'text-pink-700', ring: 'ring-pink-400' },
]

export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export function getTodayLabel() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  })
}
