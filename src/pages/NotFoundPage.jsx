import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'

const NotFoundPage = () => (
  <div className="mx-auto flex min-h-[55vh] w-full max-w-3xl flex-col items-start justify-center px-4 py-16 sm:px-6">
    <p className="text-sm font-bold uppercase tracking-[0.16em] text-leaf-700">404 · Page not found</p>
    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">This path has not been mapped.</h1>
    <p className="mt-3 max-w-xl text-sm leading-6 text-ink-500">Check the address or return to the MalliMarket home route.</p>
    <Button as={Link} className="mt-6" to="/">Go to home</Button>
  </div>
)

export default NotFoundPage
