const Input = ({
  id,
  label,
  hint,
  error,
  className = '',
  ...props
}) => (
  <div className="grid gap-1.5">
    {label && (
      <label className="text-sm font-semibold text-ink-900" htmlFor={id}>
        {label}
      </label>
    )}
    <input
      aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
      aria-invalid={Boolean(error)}
      className={`min-h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-ink-900 outline-none placeholder:text-ink-500 focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100 ${error ? 'border-red-400' : 'border-soil-200'} ${className}`}
      id={id}
      {...props}
    />
    {error ? (
      <p className="text-xs text-red-700" id={`${id}-error`}>
        {error}
      </p>
    ) : hint ? (
      <p className="text-xs text-ink-500" id={`${id}-hint`}>
        {hint}
      </p>
    ) : null}
  </div>
)

export default Input
