import Card from './Card.jsx'

const AuthFormShell = ({ eyebrow, title, description, children }) => (
  <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
    <div className="mx-auto max-w-lg">
      <div className="mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-700">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-900">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-ink-500">{description}</p>
      </div>
      <Card className="p-5 sm:p-7">{children}</Card>
    </div>
  </div>
)

export default AuthFormShell
