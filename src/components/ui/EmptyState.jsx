// ============================================================
// 🫙 EmptyState — Shown when a list is empty
// ============================================================

function EmptyState({ emoji = '📋', title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="font-display text-xl text-ink-700 mb-2">{title}</h3>
      {subtitle && <p className="text-sm text-ink-400 max-w-xs">{subtitle}</p>}
    </div>
  )
}

export default EmptyState
