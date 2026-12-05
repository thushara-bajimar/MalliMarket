const variants = {
  primary: 'bg-leaf-700 text-white shadow-sm hover:bg-leaf-800',
  secondary: 'border border-soil-200 bg-white text-ink-900 hover:border-leaf-300 hover:bg-leaf-50',
  ghost: 'text-ink-700 hover:bg-soil-100',
}

const sizes = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-12 px-5 text-base',
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  as: Element = 'button',
  ...props
}) => (
  <Element
    className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-leaf-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
    {...(Element === 'button' ? { type } : {})}
    {...props}
  >
    {children}
  </Element>
)

export default Button
