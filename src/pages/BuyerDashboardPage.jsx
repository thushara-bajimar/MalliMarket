import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import MarketplaceProductCard from '../components/MarketplaceProductCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const BuyerDashboardPage = () => {
  const { currentUser } = useAuth()
  const { allListings, orders } = useListings()
  const [selectedDistrict, setSelectedDistrict] = useState(currentUser?.district ?? 'all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const buyerOrders = orders.filter((order) => order.buyerEmail === currentUser?.email?.toLowerCase())
  const orderStats = {
    totalOrders: buyerOrders.filter((order) => order.type === 'regular').length,
    activeOrders: buyerOrders.filter((order) => order.type === 'regular' && ['pending', 'accepted'].includes(order.status)).length,
    pendingPreorders: buyerOrders.filter((order) => order.type === 'preorder' && order.status === 'pending').length,
  }
  const availableProducts = useMemo(() => {
    const matches = allListings.filter((listing) =>
      listing.status === 'active'
      && Number(listing.quantity) > 0
      && (selectedDistrict === 'all' || listing.district === selectedDistrict)
      && (selectedCategory === 'all' || listing.category === selectedCategory),
    )
    const groupedByUnit = new Map()
    matches.forEach((listing) => {
      const group = groupedByUnit.get(listing.unit) ?? []
      group.push(listing)
      groupedByUnit.set(listing.unit, group)
    })
    return [...groupedByUnit.values()]
      .flatMap((group) => group.sort((first, second) => Number(second.quantity) - Number(first.quantity) || Number(first.price) - Number(second.price)))
      .slice(0, 3)
  }, [allListings, selectedCategory, selectedDistrict])

  const stats = [
    { label: 'Total orders', value: orderStats.totalOrders },
    { label: 'Active orders', value: orderStats.activeOrders },
    { label: 'Pending pre-order requests', value: orderStats.pendingPreorders },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge>Buyer workspace</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Welcome, {currentUser?.fullName || 'Buyer'}
          </h1>
          <p className="mt-2 text-sm text-ink-500">Discover local produce and keep track of your marketplace activity.</p>
        </div>
        <Button as={Link} to="/marketplace">Browse marketplace</Button>
      </div>

      <section aria-label="Buyer order statistics" className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card className="p-5" key={stat.label}>
            <p className="text-sm font-medium text-ink-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-ink-900">{stat.value}</p>
            <p className="mt-1 text-xs text-ink-500">Current browser demo activity</p>
          </Card>
        ))}
      </section>

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-soil-200 bg-soil-50 px-4 py-3 text-sm leading-6 text-ink-700">
        <span aria-hidden="true" className="font-bold text-leaf-700">i</span>
        {/* <p>These are simulated orders and commitments. No payment is collected and pre-orders are not legally binding.</p> */}
      </div>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-700">Suggestions from current listings</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">Recommended for you</h2>
          </div>
          <Link className="text-sm font-semibold text-leaf-700 hover:text-leaf-900" to="/buyer/orders">My orders</Link>
        </div>
        <p className="mt-2 text-sm leading-6 text-ink-500">Based on your selected district/category and available listing quantities. Within each unit, larger quantities and lower listed prices are shown first—not AI predictions.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-ink-900" htmlFor="buyer-recommend-district">District</label>
            <select className="min-h-11 rounded-xl border border-soil-200 bg-white px-3.5 text-sm text-ink-900 outline-none focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100" id="buyer-recommend-district" onChange={(event) => setSelectedDistrict(event.target.value)} value={selectedDistrict}>
              <option value="all">All districts</option>
              <option>Udupi</option>
              <option>Dakshina Kannada</option>
            </select>
          </div>
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-ink-900" htmlFor="buyer-recommend-category">Category</label>
            <select className="min-h-11 rounded-xl border border-soil-200 bg-white px-3.5 text-sm text-ink-900 outline-none focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100" id="buyer-recommend-category" onChange={(event) => setSelectedCategory(event.target.value)} value={selectedCategory}>
              <option value="all">All categories</option>
              <option>Flowers</option>
              <option>Aromatic Plants</option>
              <option>Medicinal Plants</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        {availableProducts.length ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {availableProducts.map((listing) => <MarketplaceProductCard key={listing.id} listing={listing} />)}
          </div>
        ) : (
          <Card className="mt-5">
            <EmptyState description="Try another district or category, or browse all current listings." title="No matching available products" action={<Button as={Link} to="/marketplace" variant="secondary">Browse all listings</Button>} />
          </Card>
        )}
      </section>
    </div>
  )
}

export default BuyerDashboardPage
