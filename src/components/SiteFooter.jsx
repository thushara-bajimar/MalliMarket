import { Link } from 'react-router-dom'

const SiteFooter = () => (
  <footer className="border-t border-soil-200 bg-white">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-9 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
      <div>
        <Link className="text-base font-bold tracking-tight text-ink-900 hover:text-leaf-700" to="/">
          MalliMarket
        </Link>
        <p className="mt-1 text-sm text-ink-500">Growing Together. Selling Smarter.</p>
        <p className="mt-3 text-xs text-ink-500">Connecting growers and buyers across Udupi and Dakshina Kannada.</p>
      </div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
        <Link className="text-sm font-medium text-ink-500 hover:text-leaf-800" to="/marketplace">Marketplace</Link>
        <Link className="text-sm font-medium text-ink-500 hover:text-leaf-800" to="/about">About</Link>
        <Link className="text-sm font-medium text-ink-500 hover:text-leaf-800" to="/login">Log in</Link>
      </nav>
    </div>
    <div className="border-t border-soil-100 py-3 text-center text-xs text-ink-500">
      Sample application foundation · Not live market data
    </div>
  </footer>
)

export default SiteFooter
