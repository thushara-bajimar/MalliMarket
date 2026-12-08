import { useMemo, useState } from 'react'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import FarmerListingForm from '../components/FarmerListingForm.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const fallbackImage = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDVMRwf1d7vghwOuC41EbaBboYVwBSo318DWBm5TLA3DQ-1cz2zA_0Sm-U&s=10'
const filters = [
  { id: 'all', label: 'All listings' },
  { id: 'active', label: 'Active' },
  { id: 'sold out', label: 'Sold out' },
]

const formatDate = (dateValue) => new Date(`${dateValue}T00:00:00`).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const FarmerListingsPage = () => {
  const { listings, addListing, updateListing, deleteListing, setListingStatus } = useListings()
  const [filter, setFilter] = useState('all')
  const [formMode, setFormMode] = useState(null)
  const [notice, setNotice] = useState(null)

  const visibleListings = useMemo(
    () => filter === 'all' ? listings : listings.filter((listing) => listing.status === filter),
    [filter, listings],
  )

  const handleCreate = (values) => {
    addListing(values)
    setFormMode(null)
    setNotice({ type: 'success', text: 'Your product listing has been added.' })
  }

  const handleUpdate = (values) => {
    updateListing(formMode.listing.id, values)
    setFormMode(null)
    setNotice({ type: 'success', text: 'Your listing has been updated.' })
  }

  const handleDelete = (listing) => {
    if (!window.confirm(`Delete the listing for “${listing.productName}”? This cannot be undone.`)) return
    deleteListing(listing.id)
    setNotice({ type: 'success', text: `${listing.productName} was deleted.` })
  }

  const handleMarkSoldOut = (listing) => {
    if (!window.confirm(`Mark “${listing.productName}” as sold out? Its available quantity will be set to zero.`)) return
    setListingStatus(listing.id, 'sold out')
    setNotice({ type: 'success', text: `${listing.productName} is now marked sold out.` })
  }

  const startCreate = () => {
    setNotice(null)
    setFormMode({ type: 'create' })
  }

  const startEdit = (listing) => {
    setNotice(null)
    setFormMode({ type: 'edit', listing })
  }

  const cancelForm = () => setFormMode(null)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="sr-only">My listings</h1>
      <SectionHeading
        description="Add harvests, update availability and keep your own listings current."
        eyebrow="Farmer workspace"
        title="My listings"
        action={!formMode && <Button onClick={startCreate}>Add a listing</Button>}
      />

      {notice && (
        <p className={`mt-5 rounded-xl px-4 py-3 text-sm font-medium ${notice.type === 'success' ? 'bg-leaf-50 text-leaf-800' : 'bg-red-50 text-red-800'}`} role="status">
          {notice.text}
        </p>
      )}

      {formMode && (
        <Card className="mt-6 p-5 sm:p-7">
          <h2 className="mb-5 text-lg font-semibold text-ink-900">
            {formMode.type === 'edit' ? `Edit ${formMode.listing.productName}` : 'Add a product listing'}
          </h2>
          <FarmerListingForm
            key={formMode.type === 'edit' ? formMode.listing.id : 'new-listing'}
            listing={formMode.type === 'edit' ? formMode.listing : undefined}
            onCancel={cancelForm}
            onSubmit={formMode.type === 'edit' ? handleUpdate : handleCreate}
          />
        </Card>
      )}

      <div aria-label="Filter listings" className="mt-7 flex flex-wrap gap-2" role="group">
        {filters.map(({ id, label }) => (
          <Button aria-pressed={filter === id} key={id} onClick={() => setFilter(id)} size="sm" variant={filter === id ? 'primary' : 'secondary'}>
            {label} <span className="text-xs opacity-80">{id === 'all' ? listings.length : listings.filter((listing) => listing.status === id).length}</span>
          </Button>
        ))}
      </div>

      {visibleListings.length ? (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {visibleListings.map((listing) => (
            <Card className="overflow-hidden" key={listing.id}>
              <div className="grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                <img
                  alt={`${listing.productName} product`}
                  className="aspect-16/10 h-full min-h-44 w-full object-cover sm:aspect-auto"
                  loading="lazy"
                  onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage }}
                  src={listing.imageUrl || fallbackImage}
                />
                <div className="flex min-w-0 flex-col p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="wrap-break-word text-lg font-semibold text-ink-900">{listing.productName}</h2>
                      <p className="mt-1 text-sm text-ink-500">{listing.category} · {listing.location}, {listing.district}</p>
                    </div>
                    <Badge tone={listing.status === 'active' ? 'green' : 'neutral'}>{listing.status}</Badge>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-ink-700">{listing.description}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-soil-100 pt-4 text-sm">
                    <div><dt className="text-xs text-ink-500">Available</dt><dd className="mt-0.5 font-semibold text-ink-900">{listing.quantity} {listing.unit}</dd></div>
                    <div><dt className="text-xs text-ink-500">Price per unit</dt><dd className="mt-0.5 font-semibold text-ink-900">₹{Number(listing.price).toLocaleString('en-IN')}</dd></div>
                    <div className="col-span-2"><dt className="text-xs text-ink-500">Harvest / expected availability</dt><dd className="mt-0.5 font-medium text-ink-900">{formatDate(listing.harvestDate)}</dd></div>
                  </dl>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <Button onClick={() => startEdit(listing)} size="sm" variant="secondary">Edit</Button>
                    {listing.status === 'active' && <Button onClick={() => handleMarkSoldOut(listing)} size="sm" variant="ghost">Mark sold out</Button>}
                    <Button className="ml-auto" onClick={() => handleDelete(listing)} size="sm" variant="ghost">Delete</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="mt-5">
          <EmptyState
            action={filter === 'all' && !formMode ? <Button onClick={startCreate}>Add your first listing</Button> : undefined}
            description={filter === 'all' ? 'Add produce to let buyers know what you have available.' : `There are no ${filter} listings to show.`}
            title={filter === 'all' ? 'No listings yet' : `No ${filter} listings`}
          />
        </Card>
      )}
      {/* <p className="mt-5 text-xs leading-5 text-ink-500">Listings are saved in this browser and associated with your account. This is a demo workspace; prices are not independently verified and product photos are illustrative.</p> */}
    </div>
  )
}

export default FarmerListingsPage
