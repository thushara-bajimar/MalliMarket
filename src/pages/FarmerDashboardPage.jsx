import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const formatDate = (dateValue) => new Date(dateValue).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
})

const FarmerDashboardPage = () => {
  const { currentUser } = useAuth()
  const { listings, orders } = useListings()
  const activeListings = listings.filter((listing) => listing.status === 'active')
  const quantityByUnit = activeListings.reduce((totals, listing) => {
    totals[listing.unit] = (totals[listing.unit] ?? 0) + Number(listing.quantity)
    return totals
  }, {})
  const availableQuantity = Object.entries(quantityByUnit)
    .map(([unit, quantity]) => `${quantity} ${unit}`)
    .join(' · ') || '0'
  const farmerOrders = orders.filter((order) => order.farmerEmail === currentUser?.email?.toLowerCase())
  const pendingOrders = farmerOrders.filter((order) => order.type === 'regular' && order.status === 'pending').length
  const pendingPreorders = farmerOrders.filter((order) => order.type === 'preorder' && order.status === 'pending').length
  const completedOrders = farmerOrders.filter((order) => order.type === 'regular' && order.status === 'completed').length
  const interestByProduct = farmerOrders.reduce((totals, order) => {
    const current = totals[order.listingId] ?? { name: order.productName, count: 0 }
    current.count += 1
    totals[order.listingId] = current
    return totals
  }, {})
  const topInterest = Object.values(interestByProduct).sort((first, second) => second.count - first.count).slice(0, 3)
  const recentListings = [...listings]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 4)

  const stats = [
    { label: 'Active listings', value: activeListings.length, note: 'Currently offered by you' },
    { label: 'Available produce', value: availableQuantity, note: 'Active quantity, grouped by unit' },
    { label: 'Pending orders', value: pendingOrders, note: 'Awaiting your response' },
    { label: 'Pending pre-orders', value: pendingPreorders, note: 'Simulated future-harvest requests' },
    { label: 'Completed orders', value: completedOrders, note: 'Orders marked fulfilled' },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge>Farmer workspace</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Welcome, {currentUser?.fullName || 'Farmer'}
          </h1>
          <p className="mt-2 text-sm text-ink-500">Here’s a simple overview of your produce and marketplace activity.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button as={Link} to="/farmer/listings">Manage my listings</Button>
          <Button as={Link} to="/farmer/orders" variant="secondary">Review orders</Button>
        </div>
      </div>

      <section aria-label="Farmer statistics" className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <Card className="p-5" key={stat.label}>
            <p className="text-sm font-medium text-ink-500">{stat.label}</p>
            <p className="mt-2 wrap-break-word text-2xl font-semibold tracking-tight text-ink-900">{stat.value}</p>
            <p className="mt-1 text-xs text-ink-500">{stat.note}</p>
          </Card>
        ))}
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-5 sm:p-6">
          <SectionHeading
            description="Recent updates to your listings."
            title="Recent activity"
            action={<Button as={Link} size="sm" to="/farmer/listings" variant="ghost">View listings</Button>}
          />
          {recentListings.length ? (
            <ul className="mt-5 divide-y divide-soil-100">
              {recentListings.map((listing) => (
                <li className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0" key={listing.id}>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{listing.activity || 'Listing available'} · {listing.productName}</p>
                    <p className="mt-1 text-xs text-ink-500">{listing.location}, {listing.district}</p>
                  </div>
                  <span className="text-xs text-ink-500">{formatDate(listing.updatedAt)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState className="py-8" description="Add a listing to start tracking updates here." title="No activity yet" />
          )}
        </Card>

        <Card className="bg-soil-50 p-5 sm:p-6">
          <p className="text-sm font-semibold text-ink-900">Marketplace overview</p>
          <p className="mt-2 text-sm leading-6 text-ink-500">
            Orders, request statuses and inventory changes are saved in this browser demo. No payment is collected.
          </p>
          <div className="mt-5 border-t border-soil-200 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Your district</p>
            <p className="mt-1 font-semibold text-ink-900">{currentUser?.district || 'Coastal Karnataka'}</p>
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-5 sm:p-6">
        <SectionHeading
          description={`${farmerOrders.length} total order or pre-order record${farmerOrders.length === 1 ? '' : 's'} across your listings. This is recorded demo activity, not a forecast.`}
          title="Buyer interest"
        />
        {topInterest.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topInterest.map((item) => (
              <li className="rounded-xl bg-soil-50 px-4 py-3" key={item.name}>
                <p className="font-semibold text-ink-900">{item.name}</p>
                <p className="mt-1 text-sm text-ink-500">{item.count} recorded order{item.count === 1 ? '' : 's'} or request{item.count === 1 ? '' : 's'}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-ink-500">No buyer orders or requests have been recorded for your listings yet.</p>
        )}
      </Card>
    </div>
  )
}

export default FarmerDashboardPage
