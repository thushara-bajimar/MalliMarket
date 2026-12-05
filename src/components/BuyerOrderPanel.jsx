import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from './Button.jsx'
import Card from './Card.jsx'
import Input from './Input.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const currency = (amount) => `₹${Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`

const BuyerOrderPanel = ({ listing, isUpcoming, soldOut }) => {
  const { currentUser } = useAuth()
  const { placeOrder, placePreOrder } = useListings()
  const [quantity, setQuantity] = useState('1')
  const [proposedPrice, setProposedPrice] = useState(String(listing.price))
  const [expectedDate, setExpectedDate] = useState(listing.harvestDate)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const wholeUnits = listing.unit !== 'kg'
  const calculatedTotal = Number(quantity) * Number(isUpcoming ? proposedPrice : listing.price)
  const total = Number.isFinite(calculatedTotal) ? calculatedTotal : 0

  const handleRegularOrder = (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    const amount = Number(quantity)
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Enter a quantity greater than zero.')
      return
    }
    if (wholeUnits && !Number.isInteger(amount)) {
      setError('Use a whole number for bunches or packets.')
      return
    }
    if (amount > Number(listing.quantity)) {
      setError(`Only ${listing.quantity} ${listing.unit} are available.`)
      return
    }

    const result = placeOrder({ listingId: listing.id, quantity: amount })
    if (result.error) {
      setError(result.error)
      return
    }
    setSuccess('Order placed. The farmer can now review and manage it.')
  }

  const handlePreOrder = (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    const amount = Number(quantity)
    const price = Number(proposedPrice)
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Enter a quantity greater than zero.')
      return
    }
    if (wholeUnits && !Number.isInteger(amount)) {
      setError('Use a whole number for bunches or packets.')
      return
    }
    if (!Number.isFinite(price) || price <= 0) {
      setError('Enter a proposed price greater than zero.')
      return
    }
    if (!expectedDate || expectedDate < listing.harvestDate) {
      setError('Choose a date on or after the expected harvest date.')
      return
    }

    const result = placePreOrder({ listingId: listing.id, quantity: amount, proposedPrice: price, expectedDate })
    if (result.error) {
      setError(result.error)
      return
    }
    setSuccess('Pre-order request sent. The farmer can accept or reject it.')
  }

  if (soldOut) {
    return (
      <Card className="mt-5 bg-soil-50 p-5">
        <p className="font-semibold text-ink-900">This listing is sold out</p>
        <p className="mt-1 text-sm leading-6 text-ink-500">It cannot accept a regular order or a pre-order request right now.</p>
        {success && <p className="mt-3 text-sm text-leaf-800" role="status">{success}</p>}
      </Card>
    )
  }

  if (currentUser?.role !== 'buyer') {
    return (
      <Card className="mt-5 bg-soil-50 p-5">
        <p className="font-semibold text-ink-900">Buyer account required</p>
        <p className="mt-1 text-sm leading-6 text-ink-500">Log in as a buyer to place an order or send a pre-order request.</p>
        <Button as={Link} className="mt-4" to="/login" variant="secondary">Go to login</Button>
      </Card>
    )
  }

  return (
    <Card className="mt-5 p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-ink-900">{isUpcoming ? 'Request a pre-order' : 'Place an order'}</h2>
      {success && <p className="mt-3 rounded-xl bg-leaf-50 px-3.5 py-3 text-sm text-leaf-800" role="status">{success}</p>}
      {error && <p className="mt-3 rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-800" role="alert">{error}</p>}

      {isUpcoming ? (
        <form className="mt-4 grid gap-4" noValidate onSubmit={handlePreOrder}>
          <p className="text-sm leading-6 text-ink-500">This harvest is expected in the future. Send a quantity and price proposal for the farmer to review. It does not reserve current stock.</p>
          <Input id="preorder-quantity" label={`Requested quantity (${listing.unit})`} min={wholeUnits ? '1' : '0.01'} name="quantity" onChange={(event) => setQuantity(event.target.value)} step={wholeUnits ? '1' : 'any'} type="number" value={quantity} />
          <Input id="preorder-price" label="Proposed price per unit (₹)" min="0.01" name="proposedPrice" onChange={(event) => setProposedPrice(event.target.value)} step="0.01" type="number" value={proposedPrice} />
          <Input id="preorder-date" label="Expected delivery / availability date" min={listing.harvestDate} name="expectedDate" onChange={(event) => setExpectedDate(event.target.value)} type="date" value={expectedDate} />
          <p className="rounded-lg bg-soil-50 px-3 py-2.5 text-xs leading-5 text-ink-500">Simulated commitment only; this is not a legally binding contract. No payment or stock reservation is made.</p>
          <p className="text-sm font-semibold text-ink-900">Proposed total: {currency(total)}</p>
          <Button className="w-full" type="submit">Send pre-order request</Button>
        </form>
      ) : (
        <form className="mt-4 grid gap-4" noValidate onSubmit={handleRegularOrder}>
          <p className="text-sm leading-6 text-ink-500">Available stock: {listing.quantity} {listing.unit}. The quantity is reserved from the listing when the order is placed.</p>
          <Input id="order-quantity" label={`Order quantity (${listing.unit})`} min={wholeUnits ? '1' : '0.01'} max={listing.quantity} name="quantity" onChange={(event) => setQuantity(event.target.value)} step={wholeUnits ? '1' : 'any'} type="number" value={quantity} />
          <div className="rounded-xl bg-soil-50 px-4 py-3">
            <p className="text-xs text-ink-500">Total at listed price ({currency(listing.price)} per unit)</p>
            <p className="mt-1 text-xl font-semibold text-ink-900">{currency(total)}</p>
          </div>
          <Button className="w-full" type="submit">Confirm order</Button>
          <p className="text-xs leading-5 text-ink-500">Frontend demo only. No payment is collected.</p>
        </form>
      )}
    </Card>
  )
}

export default BuyerOrderPanel
