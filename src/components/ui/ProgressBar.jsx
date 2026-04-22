// ============================================================
// 📊 ProgressBar — Animated progress indicator
// ============================================================
// CONCEPT: "width" is controlled by a prop (percentage).
// We use inline style for dynamic values — Tailwind can't
// generate classes for arbitrary numbers like "width: 73%".
// ============================================================

function ProgressBar({ value = 0, max = 100, color = 'bg-leaf-500', className = '' }) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={`w-full bg-ink-100 rounded-full overflow-hidden ${className}`} style={{ height: '6px' }}>
      <div
        className={`h-full ${color} rounded-full transition-all duration-700 ease-out`}
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemax={max}
      />
    </div>
  )
}

export default ProgressBar
