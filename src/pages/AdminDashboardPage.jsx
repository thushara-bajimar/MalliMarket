import Badge from '../components/Badge.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const currency = (amount) => `₹${Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
const roleLabel = (role) => role === 'farmer' ? 'Farmer' : 'Buyer'
const statusTone = { pending: 'amber', accepted: 'green', completed: 'neutral', rejected: 'red' }

const AdminDashboardPage = () => {
  const { adminUserOverview } = useAuth()
  const { allListings, orders } = useListings()
  const marketplaceUsers = adminUserOverview.filter((user) => ['farmer', 'buyer'].includes(user.role))
  const activeListings = allListings.filter((listing) => listing.status === 'active' && Number(listing.quantity) > 0)
  const regularOrders = orders.filter((order) => order.type === 'regular')
  const preorderRequests = orders.filter((order) => order.type === 'preorder')
  const recentOrders = [...orders]
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt))
    .slice(0, 10)

  const stats = [
    { label: 'Total demo users', value: adminUserOverview.length, note: 'Includes admin; user table lists farmers and buyers' },
    { label: 'Farmer listings', value: allListings.length, note: 'All statuses' },
    { label: 'Active listings', value: activeListings.length, note: 'Available quantity greater than zero' },
    { label: 'Regular orders', value: regularOrders.length, note: 'All recorded statuses' },
    { label: 'Pre-order requests', value: preorderRequests.length, note: 'All recorded statuses' },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div>
        <Badge tone="neutral">Administrator · Demo overview</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">Admin dashboard</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-500">
          A read-only overview of accounts, listings and orders stored in this browser demo. This page is not a real administrative security system.
        </p>
      </div>

      <section aria-label="Marketplace summary" className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <Card className="p-5" key={stat.label}>
            <p className="text-sm font-medium text-ink-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-ink-900">{stat.value}</p>
            <p className="mt-1 text-xs leading-5 text-ink-500">{stat.note}</p>
          </Card>
        ))}
      </section>

      <section className="mt-8">
        <SectionHeading description={`${marketplaceUsers.length} farmer and buyer accounts in this browser.`} title="User overview" />
        <Card className="mt-4 overflow-hidden">
          {marketplaceUsers.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] divide-y divide-soil-200 text-left text-sm">
                <thead className="bg-soil-50 text-xs uppercase tracking-wide text-ink-500">
                  <tr><th className="px-5 py-3 font-semibold">Name</th><th className="px-5 py-3 font-semibold">Email</th><th className="px-5 py-3 font-semibold">Role</th></tr>
                </thead>
                <tbody className="divide-y divide-soil-100">
                  {marketplaceUsers.map((user) => (
                    <tr key={user.email}>
                      <td className="px-5 py-4 font-medium text-ink-900">{user.fullName || 'Unnamed user'}</td>
                      <td className="px-5 py-4 text-ink-700">{user.email}</td>
                      <td className="px-5 py-4"><Badge tone={user.role === 'farmer' ? 'green' : 'neutral'}>{roleLabel(user.role)}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState className="py-8" description="Farmer and buyer accounts will appear here." title="No marketplace users yet" />
          )}
        </Card>
      </section>

      <section className="mt-8">
        <SectionHeading description={`${allListings.length} listings across demo farmer accounts.`} title="Product overview" />
        <Card className="mt-4 overflow-hidden">
          {allListings.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[48rem] divide-y divide-soil-200 text-left text-sm">
                <thead className="bg-soil-50 text-xs uppercase tracking-wide text-ink-500">
                  <tr><th className="px-5 py-3 font-semibold">Product</th><th className="px-5 py-3 font-semibold">Farmer</th><th className="px-5 py-3 font-semibold">District</th><th className="px-5 py-3 font-semibold">Price</th><th className="px-5 py-3 font-semibold">Availability / status</th></tr>
                </thead>
                <tbody className="divide-y divide-soil-100">
                  {allListings.map((listing) => (
                    <tr key={listing.id}>
                      <td className="px-5 py-4 font-medium text-ink-900">{listing.productName}</td>
                      <td className="px-5 py-4 text-ink-700">{listing.farmerName || 'Local farmer'}</td>
                      <td className="px-5 py-4 text-ink-700">{listing.district}</td>
                      <td className="px-5 py-4 text-ink-700">{currency(listing.price)} / {listing.unit}</td>
                      <td className="px-5 py-4"><div className="flex flex-wrap items-center gap-2"><span className="text-ink-700">{listing.quantity} {listing.unit}</span><Badge tone={listing.status === 'active' && Number(listing.quantity) > 0 ? 'green' : 'neutral'}>{listing.status}</Badge></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState className="py-8" description="Listings created in this browser will appear here." title="No product listings yet" />
          )}
        </Card>
      </section>

      <section className="mt-8">
        <SectionHeading description={`Showing the ${Math.min(recentOrders.length, 10)} most recent of ${orders.length} recorded orders and requests.`} title="Recent orders" />
        <Card className="mt-4 overflow-hidden">
          {recentOrders.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[52rem] divide-y divide-soil-200 text-left text-sm">
                <thead className="bg-soil-50 text-xs uppercase tracking-wide text-ink-500">
                  <tr><th className="px-5 py-3 font-semibold">Product</th><th className="px-5 py-3 font-semibold">Buyer</th><th className="px-5 py-3 font-semibold">Farmer</th><th className="px-5 py-3 font-semibold">Quantity</th><th className="px-5 py-3 font-semibold">Type</th><th className="px-5 py-3 font-semibold">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-soil-100">
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="px-5 py-4 font-medium text-ink-900">{order.productName}</td>
                      <td className="px-5 py-4 text-ink-700">{order.buyerName || order.buyerEmail}</td>
                      <td className="px-5 py-4 text-ink-700">{order.farmerName || 'Local farmer'}</td>
                      <td className="px-5 py-4 text-ink-700">{order.quantity} {order.unit}</td>
                      <td className="px-5 py-4 text-ink-700">{order.type === 'preorder' ? 'Pre-order' : 'Regular order'}</td>
                      <td className="px-5 py-4"><Badge tone={statusTone[order.status] || 'neutral'}>{order.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState className="py-8" description="Buyer orders and pre-order requests will appear here." title="No orders or requests yet" />
          )}
        </Card>
      </section>

      <p className="mt-6 text-xs leading-5 text-ink-500">Demo data is local to this browser and may include sample records. This overview does not provide moderation, account management or server-side access control.</p>
    </div>
  )
}

export default AdminDashboardPage
