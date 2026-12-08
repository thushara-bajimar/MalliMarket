import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import OrderCard from '../components/OrderCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'regular', label: 'Regular orders' },
  { id: 'preorder', label: 'Pre-orders' },
]

const BuyerOrdersPage = () => {
  const { currentUser } = useAuth()
  const { orders } = useListings()
  const [filter, setFilter] = useState('all')
  const buyerOrders = useMemo(() => orders
    .filter((order) => order.buyerEmail === currentUser?.email?.toLowerCase())
    .filter((order) => filter === 'all' || order.type === filter)
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt)), [currentUser?.email, filter, orders])

  const totalOrders = orders.filter((order) => order.buyerEmail === currentUser?.email?.toLowerCase()).length

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge>Buyer workspace</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">My orders</h1>
          <p className="mt-2 text-sm leading-6 text-ink-500">Review regular orders and future-harvest requests from this browser.</p>
        </div>
        <Button as={Link} to="/marketplace" variant="secondary">Browse marketplace</Button>
      </div>

      <div className="mt-6 rounded-xl border border-soil-200 bg-soil-50 px-4 py-3 text-sm leading-6 text-ink-700">
        {/* These records simulate marketplace activity only. No payment is collected, and pre-order commitments are not legally binding. */}
      </div>
      <div aria-label="Filter my orders" className="mt-6 flex flex-wrap gap-2" role="group">
        {filters.map(({ id, label }) => (
          <Button aria-pressed={filter === id} key={id} onClick={() => setFilter(id)} size="sm" variant={filter === id ? 'primary' : 'secondary'}>
            {label} <span className="text-xs opacity-80">{id === 'all' ? totalOrders : orders.filter((order) => order.buyerEmail === currentUser?.email?.toLowerCase() && order.type === id).length}</span>
          </Button>
        ))}
      </div>

      {buyerOrders.length ? (
        <div className="mt-5 grid gap-4">
          {buyerOrders.map((order) => <OrderCard key={order.id} order={order} perspective="buyer" />)}
        </div>
      ) : (
        <Card className="mt-5">
          <EmptyState
            action={<Button as={Link} to="/marketplace">Explore produce</Button>}
            description={filter === 'all' ? 'Your confirmed orders and submitted pre-order requests will appear here.' : `No ${filter === 'preorder' ? 'pre-orders' : 'regular orders'} found.`}
            title="Nothing here yet"
          />
        </Card>
      )}
    </div>
  )
}

export default BuyerOrdersPage
