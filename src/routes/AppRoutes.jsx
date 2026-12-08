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
import ProductDetailPage from '../pages/ProductDetailPage.jsx'
import RegisterPage from '../pages/RegisterPage.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

const roleRoutes = [
  {
    role: 'farmer',
    pages: [
      { path: '/farmer/dashboard', component: FarmerDashboardPage },
      { path: '/farmer/listings', component: FarmerListingsPage },
      { path: '/farmer/orders', component: FarmerOrdersPage },
    ],
  },
  {
    role: 'buyer',
    pages: [
      { path: '/buyer/dashboard', component: BuyerDashboardPage },
      { path: '/buyer/orders', component: BuyerOrdersPage },
    ],
  },
  {
    role: 'admin',
    pages: [{ path: '/admin/dashboard', component: AdminDashboardPage }],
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
      {roleRoutes.map(({ role, pages }) => (
        <Route element={<ProtectedRoute roles={[role]} />} key={role}>
          {pages.map(({ path, component: Page }) => (
            <Route element={<Page />} key={path} path={path} />
          ))}
        </Route>
      ))}
      <Route element={<NotFoundPage />} path="*" />
    </Route>
  </Routes>
)

export default AppRoutes
