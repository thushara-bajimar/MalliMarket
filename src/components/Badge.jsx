const tones = {
  green: 'bg-leaf-50 text-leaf-800 ring-leaf-200',
  neutral: 'bg-soil-100 text-ink-700 ring-soil-200',
  amber: 'bg-amber-50 text-amber-800 ring-amber-200',
  red: 'bg-red-50 text-red-800 ring-red-200',
}

const Badge = ({ children, tone = 'green', className = '' }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${tones[tone]} ${className}`}
  >
    {children}
  </span>
)

export default Badge
