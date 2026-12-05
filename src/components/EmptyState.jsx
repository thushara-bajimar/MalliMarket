const EmptyState = ({ title, description, action, className = '' }) => (
  <div className={`flex flex-col items-center px-5 py-12 text-center ${className}`}>
    <span aria-hidden="true" className="mb-4 grid size-12 place-items-center rounded-2xl bg-leaf-50 text-leaf-700">
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24">
        <path d="M5 19h14M7 16V8l5-3 5 3v8M10 19v-5h4v5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
      </svg>
    </span>
    <h3 className="text-base font-semibold text-ink-900">{title}</h3>
    {description && <p className="mt-1 max-w-md text-sm leading-6 text-ink-500">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
)

export default EmptyState
