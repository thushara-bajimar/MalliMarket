import { Route, Routes } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout.jsx'
import HomePage from '../pages/HomePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import PlaceholderPage from '../pages/PlaceholderPage.jsx'

const pageRoutes = [
  { path: '/marketplace', title: 'Marketplace', audience: 'Public page' },
  { path: '/about', title: 'About MalliMarket', audience: 'Public page' },
  { path: '/login', title: 'Log in', audience: 'Account access' },
  { path: '/register', title: 'Create an account', audience: 'Account access' },
  { path: '/farmer/dashboard', title: 'Farmer dashboard', audience: 'Farmer' },
  { path: '/farmer/listings', title: 'Farmer listings', audience: 'Farmer' },
  { path: '/farmer/orders', title: 'Farmer orders', audience: 'Farmer' },
  { path: '/buyer/dashboard', title: 'Buyer dashboard', audience: 'Buyer' },
  { path: '/buyer/orders', title: 'Buyer orders', audience: 'Buyer' },
  { path: '/admin/dashboard', title: 'Admin dashboard', audience: 'Administrator' },
]

const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route element={<HomePage />} path="/" />
      {pageRoutes.map(({ path, title, audience }) => (
        <Route
          element={<PlaceholderPage audience={audience} title={title} />}
          key={path}
          path={path}
        />
      ))}
      <Route element={<NotFoundPage />} path="*" />
    </Route>
  </Routes>
)

export default AppRoutes
