// ============================================================
// 🔘 Button — Reusable UI Component
// ============================================================
// This is a "dumb" / presentational component.
// It receives props and renders UI — no state, no hooks.
// "variant" prop controls the visual style.
//
// This teaches: props destructuring, default props, template literals
// ============================================================

function Button({ children, onClick, variant = 'primary', size = 'md', disabled = false, className = '', type = 'button' }) {
  const base = 'inline-flex items-center justify-center font-body font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-ink-800 text-ink-50 hover:bg-ink-700 focus:ring-ink-500 active:scale-95',
    secondary: 'bg-ink-100 text-ink-700 hover:bg-ink-200 focus:ring-ink-400 active:scale-95',
    ghost: 'bg-transparent text-ink-500 hover:bg-ink-100 hover:text-ink-800 focus:ring-ink-300 active:scale-95',
    danger: 'bg-rose-500 text-white hover:bg-rose-600 focus:ring-rose-400 active:scale-95',
    success: 'bg-leaf-500 text-white hover:bg-leaf-600 focus:ring-leaf-400 active:scale-95',
  }

  const sizes = {
    sm: 'text-xs px-2.5 py-1.5 gap-1',
    md: 'text-sm px-4 py-2 gap-1.5',
    lg: 'text-base px-5 py-2.5 gap-2',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
