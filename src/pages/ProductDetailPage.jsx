import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { useListings } from '../context/ListingsContext.jsx'
import { farmerDisplayName } from '../lib/marketplaceUtils.js'

const fallbackImage = 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85'
const today = new Date().toISOString().slice(0, 10)

const formatDate = (dateValue) => new Date(`${dateValue}T00:00:00`).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const ProductDetailPage = () => {
  const { productId } = useParams()
  const { allListings } = useListings()
  const listing = allListings.find((item) => item.id === productId)

  if (!listing) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Card className="mx-auto max-w-2xl p-6 sm:p-8">
          <h1 className="text-2xl font-semibold text-ink-900">Listing not found</h1>
          <p className="mt-2 text-sm text-ink-500">This listing may have been removed by the farmer.</p>
          <Button as={Link} className="mt-5" to="/marketplace" variant="secondary">Back to marketplace</Button>
        </Card>
      </div>
    )
  }

  const soldOut = listing.status === 'sold out' || Number(listing.quantity) <= 0
  const isUpcoming = listing.harvestDate > today

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link className="text-sm font-semibold text-leaf-700 hover:text-leaf-900" to="/marketplace">← Back to marketplace</Link>
      <div className="mt-5 grid items-start gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <img
            alt={`${listing.productName}; illustrative product photo`}
            className="aspect-4/3 w-full rounded-card object-cover shadow-card"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage }}
            src={listing.imageUrl || fallbackImage}
          />
          <p className="mt-2 text-xs text-ink-500">Product photo is illustrative.</p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="neutral">{listing.category}</Badge>
            <Badge tone={soldOut ? 'neutral' : 'green'}>{soldOut ? 'Sold out' : 'Available'}</Badge>
          </div>
          <h1 className="mt-3 wrap-break-word text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{listing.productName}</h1>
          <p className="mt-3 text-sm leading-6 text-ink-700">{listing.description}</p>

          <Card className="mt-6 p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Indicative price</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-ink-900">₹{Number(listing.price).toLocaleString('en-IN')} <span className="text-base font-medium text-ink-500">per unit</span></p>
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-soil-100 pt-4 text-sm">
              <div><dt className="text-xs text-ink-500">Available quantity</dt><dd className="mt-1 font-semibold text-ink-900">{listing.quantity} {listing.unit}</dd></div>
              <div><dt className="text-xs text-ink-500">Harvest / expected availability</dt><dd className="mt-1 font-semibold text-ink-900">{formatDate(listing.harvestDate)}</dd></div>
              <div className="col-span-2"><dt className="text-xs text-ink-500">Grown by</dt><dd className="mt-1 font-semibold text-ink-900">{farmerDisplayName(listing)}</dd></div>
              <div className="col-span-2"><dt className="text-xs text-ink-500">Location</dt><dd className="mt-1 font-semibold text-ink-900">{listing.location}, {listing.district}</dd></div>
            </dl>
          </Card>

          <Button className="mt-5 w-full" disabled title={soldOut ? 'This produce is sold out.' : 'Ordering will be available in a later development stage.'}>
            {soldOut ? 'Sold out' : isUpcoming ? 'Pre-order coming in a later stage' : 'Ordering coming in a later stage'}
          </Button>
          <p className="mt-3 text-xs leading-5 text-ink-500">
            {soldOut
              ? 'This listing is not available for purchase.'
              : 'Order and pre-order workflows are not active yet. Prices shown are farmer-provided sample data, not verified market rates.'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
