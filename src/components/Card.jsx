const Card = ({ as: Element = 'div', className = '', children, ...props }) => (
  <Element
    className={`rounded-card border border-soil-200 bg-white shadow-card ${className}`}
    {...props}
  >
    {children}
  </Element>
)

export default Card
