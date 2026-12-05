import Badge from './Badge.jsx'
import Button from './Button.jsx'
import Card from './Card.jsx'
import { farmerDisplayName } from '../lib/marketplaceUtils.js'

const statusTone = {
  pending: 'amber',
  accepted: 'green',
  completed: 'neutral',
  rejected: 'red',
  cancelled: 'neutral',
}

const formatDate = (dateValue) => new Date(dateValue).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const formatCurrency = (value) => `₹${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`

const OrderCard = ({ order, perspective, actions }) => {
  const counterpartName = perspective === 'farmer'
    ? order.buyerName
    : farmerDisplayName({ farmerName: order.farmerName === 'Local farmer' ? '' : order.farmerName, ownerEmail: order.farmerEmail })
  const counterpartEmail = perspective === 'farmer' ? order.buyerEmail : order.farmerEmail
  const counterpartLabel = perspective === 'farmer' ? 'Buyer' : 'Farmer'

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="neutral">{order.type === 'preorder' ? 'Pre-order request' : 'Regular order'}</Badge>
            <Badge tone={statusTone[order.status] ?? 'neutral'}>{order.status}</Badge>
          </div>
          <h2 className="mt-3 text-lg font-semibold text-ink-900">{order.productName}</h2>
          <p className="mt-1 text-sm text-ink-500">{order.location}, {order.district}</p>
        </div>
        <p className="text-xs text-ink-500">Placed {formatDate(order.createdAt)}</p>
      </div>

      <dl className="mt-5 grid gap-x-6 gap-y-4 border-t border-soil-100 pt-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <dt className="text-xs text-ink-500">{counterpartLabel}</dt>
          <dd className="mt-1 font-semibold text-ink-900">{counterpartName || 'Marketplace user'}</dd>
          <dd className="mt-0.5 break-all text-xs text-ink-500">{counterpartEmail}</dd>
        </div>
        <div><dt className="text-xs text-ink-500">Quantity</dt><dd className="mt-1 font-semibold text-ink-900">{order.quantity} {order.unit}</dd></div>
        <div><dt className="text-xs text-ink-500">Price per unit</dt><dd className="mt-1 font-semibold text-ink-900">{formatCurrency(order.pricePerUnit)}</dd></div>
        <div><dt className="text-xs text-ink-500">{order.type === 'preorder' ? 'Proposed total' : 'Order total'}</dt><dd className="mt-1 font-semibold text-ink-900">{formatCurrency(order.totalPrice)}</dd></div>
        {order.type === 'preorder' && (
          <div><dt className="text-xs text-ink-500">Expected availability / delivery</dt><dd className="mt-1 font-semibold text-ink-900">{formatDate(order.expectedDate)}</dd></div>
        )}
      </dl>

      {order.type === 'preorder' && (
        <p className="mt-4 rounded-lg bg-soil-50 px-3 py-2 text-xs leading-5 text-ink-500">
          Simulated pre-order commitment only; this is not a legally binding contract.
        </p>
      )}
      {actions && <div className="mt-5 flex flex-wrap gap-2 border-t border-soil-100 pt-4">{actions}</div>}
    </Card>
  )
}

export const OrderAction = ({ children, onClick, variant = 'secondary' }) => (
  <Button onClick={onClick} size="sm" variant={variant}>{children}</Button>
)

export default OrderCard
