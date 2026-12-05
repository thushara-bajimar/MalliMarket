import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { DEMO_FARMER_EMAIL } from '../data/farmerSampleListings.js'
import { useListings } from '../context/ListingsContext.jsx'

const sampleOrderStats = { pendingRequests: 2, completedOrders: 8 }

const formatDate = (dateValue) => new Date(dateValue).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
})

const FarmerDashboardPage = () => {
  const { currentUser } = useAuth()
  const { listings } = useListings()
  const activeListings = listings.filter((listing) => listing.status === 'active')
  const quantityByUnit = activeListings.reduce((totals, listing) => {
    totals[listing.unit] = (totals[listing.unit] ?? 0) + Number(listing.quantity)
    return totals
  }, {})
  const availableQuantity = Object.entries(quantityByUnit)
    .map(([unit, quantity]) => `${quantity} ${unit}`)
    .join(' · ') || '0'
  const orders = currentUser?.email === DEMO_FARMER_EMAIL ? sampleOrderStats : { pendingRequests: 0, completedOrders: 0 }
  const recentListings = [...listings]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 4)

  const stats = [
    { label: 'Active listings', value: activeListings.length, note: 'Currently offered by you' },
    { label: 'Available produce', value: availableQuantity, note: 'Active quantity, grouped by unit' },
    { label: 'Pending buyer requests', value: orders.pendingRequests, note: 'Sample marketplace activity' },
    { label: 'Completed orders', value: orders.completedOrders, note: 'Sample marketplace activity' },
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
        <Button as={Link} to="/farmer/listings">Manage my listings</Button>
      </div>

      <section aria-label="Farmer statistics" className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
            Orders and buyer requests are not connected in this stage. Demo farmer counts are sample figures; new farmer accounts start at zero.
          </p>
          <div className="mt-5 border-t border-soil-200 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Your district</p>
            <p className="mt-1 font-semibold text-ink-900">{currentUser?.district || 'Coastal Karnataka'}</p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default FarmerDashboardPage
