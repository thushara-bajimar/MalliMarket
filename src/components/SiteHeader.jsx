import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Button from './Button.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const mainLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/about', label: 'About' },
  { to: '/assistant', label: 'Malli Assistant' },
]

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-leaf-500 focus-visible:ring-offset-2 ${isActive ? 'bg-leaf-50 text-leaf-800' : 'text-ink-700 hover:bg-soil-100 hover:text-ink-900'}`
const roleLabels = { farmer: 'Farmer', buyer: 'Buyer', admin: 'Admin' }

const SiteHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/', { replace: true })
    logout()
    setMenuOpen(false)
  }

  const dashboardPath = currentUser ? `/${currentUser.role}/dashboard` : '/login'
  const navLinks = currentUser?.role === 'buyer'
    ? [
        mainLinks[0],
        { to: '/marketplace', label: 'Browse Marketplace' },
        mainLinks[2],
        mainLinks[3],
        { to: '/buyer/orders', label: 'My Orders' },
      ]
    : mainLinks
  const accountActions = currentUser ? (
    <>
      <NavLink className="rounded-lg px-3 py-2 text-sm font-semibold text-ink-700 hover:text-ink-900" to={dashboardPath}>
        {roleLabels[currentUser.role]} dashboard
      </NavLink>
      <Button onClick={handleLogout} variant="secondary">Log out</Button>
    </>
  ) : (
    <>
      <NavLink className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'text-leaf-800' : 'text-ink-700 hover:text-ink-900'}`} to="/login">
        Log in
      </NavLink>
      <Button as={Link} to="/register">Get started</Button>
    </>
  )

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-30 border-b border-soil-200 bg-soil-50/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <Link
          aria-label="MalliMarket home"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-leaf-500 focus-visible:ring-offset-2"
          onClick={() => setMenuOpen(false)}
          to="/"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-leaf-700 text-white">
            <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24">
              <path d="M19.5 4.5c-7.7.2-12.4 2.8-13.8 7.4-.8 2.7.8 5.3 3.6 5.3 4.9 0 8.5-5.3 10.2-12.7ZM5.2 19.5c2-4.3 5.1-7.5 9.3-9.7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-ink-900 sm:text-lg">MalliMarket</span>
            <span className="hidden text-[11px] font-medium text-ink-500 sm:block">Growing Together. Selling Smarter.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink className={linkClass} end={link.end} key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">{accountActions}</div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="grid size-11 place-items-center rounded-xl border border-soil-200 bg-white text-ink-900 transition-colors hover:bg-soil-100 focus-visible:ring-2 focus-visible:ring-leaf-500 focus-visible:ring-offset-2 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? (
            <svg aria-hidden="true" fill="none" height="21" viewBox="0 0 24 24" width="21"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" /></svg>
          ) : (
            <svg aria-hidden="true" fill="none" height="21" viewBox="0 0 24 24" width="21"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" /></svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-soil-200 bg-white px-4 py-4 shadow-lg lg:hidden" id="mobile-navigation">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navLinks.map((link) => (
              <NavLink className={linkClass} end={link.end} key={link.to} onClick={() => setMenuOpen(false)} to={link.to}>
                {link.label}
              </NavLink>
            ))}
            <div className="mt-3 grid grid-cols-2 items-center gap-2 border-t border-soil-100 pt-4" onClick={() => setMenuOpen(false)}>
              {accountActions}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}

export default SiteHeader
