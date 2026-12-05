import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import OrderCard, { OrderAction } from '../components/OrderCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const filters = [
  { id: 'all', label: 'All activity' },
  { id: 'regular', label: 'Regular orders' },
  { id: 'preorder', label: 'Pre-order requests' },
]

const FarmerOrdersPage = () => {
  const { currentUser } = useAuth()
  const { orders, updateOrderStatus } = useListings()
  const [filter, setFilter] = useState('all')
  const [notice, setNotice] = useState('')
  const farmerOrders = useMemo(() => orders
    .filter((order) => order.farmerEmail === currentUser?.email?.toLowerCase())
    .filter((order) => filter === 'all' || order.type === filter)
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt)), [currentUser?.email, filter, orders])

  const changeStatus = (order, status) => {
    const result = updateOrderStatus(order.id, status)
    setNotice(result.error || `${order.type === 'preorder' ? 'Pre-order request' : 'Order'} ${status}.`)
  }

  const actionsFor = (order) => {
    if (order.status === 'pending') {
      return (
        <>
          <OrderAction onClick={() => changeStatus(order, 'accepted')} variant="primary">Accept</OrderAction>
          <OrderAction onClick={() => changeStatus(order, 'rejected')} variant="secondary">Reject</OrderAction>
        </>
      )
    }
    if (order.type === 'regular' && order.status === 'accepted') {
      return <OrderAction onClick={() => changeStatus(order, 'completed')} variant="primary">Mark completed</OrderAction>
    }
    return null
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div>
        <Badge>Farmer workspace</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">Orders &amp; requests</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-500">Review buyer orders for your produce and respond to future-harvest requests.</p>
      </div>

      {notice && <p className="mt-5 rounded-xl bg-leaf-50 px-4 py-3 text-sm text-leaf-800" role="status">{notice}</p>}
      <div aria-label="Filter orders" className="mt-6 flex flex-wrap gap-2" role="group">
        {filters.map(({ id, label }) => (
          <Button aria-pressed={filter === id} key={id} onClick={() => setFilter(id)} size="sm" variant={filter === id ? 'primary' : 'secondary'}>
            {label} <span className="text-xs opacity-80">{id === 'all' ? orders.filter((order) => order.farmerEmail === currentUser?.email?.toLowerCase()).length : orders.filter((order) => order.farmerEmail === currentUser?.email?.toLowerCase() && order.type === id).length}</span>
          </Button>
        ))}
      </div>
      <p className="mt-4 text-xs leading-5 text-ink-500">Regular order stock is reserved when placed and returned to the listing if you reject it. Pre-orders are simulated, do not reserve stock, and are not legally binding.</p>

      {farmerOrders.length ? (
        <div className="mt-5 grid gap-4">
          {farmerOrders.map((order) => <OrderCard actions={actionsFor(order)} key={order.id} order={order} perspective="farmer" />)}
        </div>
      ) : (
        <Card className="mt-5">
          <EmptyState description={filter === 'all' ? 'Buyer orders and pre-order requests for your listings will appear here.' : `No ${filter === 'preorder' ? 'pre-order requests' : 'regular orders'} yet.`} title="No orders or requests yet" />
        </Card>
      )}
      <Button as={Link} className="mt-6" to="/farmer/dashboard" variant="secondary">Back to dashboard</Button>
    </div>
  )
}

export default FarmerOrdersPage
