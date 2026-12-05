import { Link } from 'react-router-dom'
import Badge from './Badge.jsx'
import Card from './Card.jsx'
import { farmerDisplayName } from '../lib/marketplaceUtils.js'

const fallbackImage = 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80'

const formatDate = (dateValue) => new Date(`${dateValue}T00:00:00`).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const MarketplaceProductCard = ({ listing }) => {
  const soldOut = listing.status === 'sold out' || Number(listing.quantity) <= 0

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <Link aria-label={`View ${listing.productName} details`} className="block overflow-hidden" to={`/marketplace/${encodeURIComponent(listing.id)}`}>
        <img
          alt={`${listing.productName}; illustrative product photo`}
          className="aspect-16/10 w-full object-cover"
          loading="lazy"
          onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage }}
          src={listing.imageUrl || fallbackImage}
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="wrap-break-word text-lg font-semibold text-ink-900">
              <Link className="hover:text-leaf-800 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-leaf-700" to={`/marketplace/${encodeURIComponent(listing.id)}`}>
                {listing.productName}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-ink-500">{listing.category}</p>
          </div>
          <Badge tone={soldOut ? 'neutral' : 'green'}>{soldOut ? 'Sold out' : 'Available'}</Badge>
        </div>

        <p className="mt-3 text-sm text-ink-700">By {farmerDisplayName(listing)}</p>
        <p className="mt-1 text-sm text-ink-500">{listing.location}, {listing.district}</p>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-soil-100 pt-4">
          <p className="text-xs text-ink-500">Available<span className="mt-1 block text-sm font-semibold text-ink-900">{listing.quantity} {listing.unit}</span></p>
          <p className="text-xs text-ink-500">Price per unit<span className="mt-1 block text-sm font-semibold text-ink-900">₹{Number(listing.price).toLocaleString('en-IN')}</span></p>
          <p className="col-span-2 text-xs text-ink-500">Harvest / expected availability<span className="mt-1 block text-sm font-medium text-ink-900">{formatDate(listing.harvestDate)}</span></p>
        </div>
        <Link className="mt-4 inline-flex min-h-10 items-center justify-center rounded-xl border border-soil-200 px-4 text-sm font-semibold text-ink-900 transition-colors hover:border-leaf-300 hover:bg-leaf-50 focus-visible:ring-2 focus-visible:ring-leaf-500 focus-visible:ring-offset-2" to={`/marketplace/${encodeURIComponent(listing.id)}`}>
          View details
        </Link>
      </div>
    </Card>
  )
}

export default MarketplaceProductCard
