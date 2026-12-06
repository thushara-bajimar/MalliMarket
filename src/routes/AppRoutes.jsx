import { Route, Routes } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout.jsx'
import AssistantPage from '../pages/AssistantPage.jsx'
import AdminDashboardPage from '../pages/AdminDashboardPage.jsx'
import BuyerDashboardPage from '../pages/BuyerDashboardPage.jsx'
import BuyerOrdersPage from '../pages/BuyerOrdersPage.jsx'
import FarmerDashboardPage from '../pages/FarmerDashboardPage.jsx'
import FarmerListingsPage from '../pages/FarmerListingsPage.jsx'
import FarmerOrdersPage from '../pages/FarmerOrdersPage.jsx'
import HomePage from '../pages/HomePage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import MarketplacePage from '../pages/MarketplacePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import PlaceholderPage from '../pages/PlaceholderPage.jsx'
import ProductDetailPage from '../pages/ProductDetailPage.jsx'
import RegisterPage from '../pages/RegisterPage.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

const publicRoutes = [
  { path: '/about', title: 'About MalliMarket', audience: 'Public page' },
]

const roleRoutes = [
  {
    role: 'farmer',
    pages: [
      { path: '/farmer/dashboard', title: 'Farmer dashboard', audience: 'Farmer', component: FarmerDashboardPage },
      { path: '/farmer/listings', title: 'Farmer listings', audience: 'Farmer', component: FarmerListingsPage },
      { path: '/farmer/orders', title: 'Farmer orders', audience: 'Farmer', component: FarmerOrdersPage },
    ],
  },
  {
    role: 'buyer',
    pages: [
      { path: '/buyer/dashboard', title: 'Buyer dashboard', audience: 'Buyer', component: BuyerDashboardPage },
      { path: '/buyer/orders', title: 'Buyer orders', audience: 'Buyer', component: BuyerOrdersPage },
    ],
  },
  {
    role: 'admin',
    pages: [{ path: '/admin/dashboard', title: 'Admin dashboard', audience: 'Administrator', component: AdminDashboardPage }],
  },
]

const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route element={<HomePage />} path="/" />
      <Route element={<AssistantPage />} path="/assistant" />
      <Route element={<MarketplacePage />} path="/marketplace" />
      <Route element={<ProductDetailPage />} path="/marketplace/:productId" />
      <Route element={<LoginPage />} path="/login" />
      <Route element={<RegisterPage />} path="/register" />
      {publicRoutes.map(({ path, title, audience }) => (
        <Route element={<PlaceholderPage audience={audience} title={title} />} key={path} path={path} />
      ))}
      {roleRoutes.map(({ role, pages }) => (
        <Route element={<ProtectedRoute roles={[role]} />} key={role}>
          {pages.map(({ path, title, audience, component: Page }) => (
            <Route
              element={Page ? <Page /> : <PlaceholderPage audience={audience} title={title} />}
              key={path}
              path={path}
            />
          ))}
        </Route>
      ))}
      <Route element={<NotFoundPage />} path="*" />
    </Route>
  </Routes>
)

export default AppRoutes
