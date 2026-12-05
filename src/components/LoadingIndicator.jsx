const LoadingIndicator = ({ label = 'Loading', className = '' }) => (
  <div
    aria-label={label}
    className={`inline-flex items-center gap-3 text-sm font-medium text-ink-700 ${className}`}
    role="status"
  >
    <span className="size-5 animate-spin rounded-full border-2 border-leaf-200 border-t-leaf-700" />
    <span>{label}</span>
  </div>
)

export default LoadingIndicator
