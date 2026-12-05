const SectionHeading = ({ eyebrow, title, description, action, className = '' }) => (
  <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`}>
    <div className="max-w-2xl">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-leaf-700">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-2 text-sm leading-6 text-ink-500">{description}</p>}
    </div>
    {action}
  </div>
)

export default SectionHeading
