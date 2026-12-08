/* eslint-disable react/only-export-components */
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import { DEMO_FARMER_EMAIL, farmerSampleListings } from '../data/farmerSampleListings.js'
import { farmerDisplayName } from '../lib/marketplaceUtils.js'

const STORAGE_KEY = 'mallimarket-listings'
const ORDERS_STORAGE_KEY = 'mallimarket-orders'

const readListings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return { [DEMO_FARMER_EMAIL]: farmerSampleListings }
    const listingsByOwner = JSON.parse(stored)
    if (!listingsByOwner || typeof listingsByOwner !== 'object') return {}

    const updatedFlowerImages = {
      'demo-listing-mallige': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-a8njQBvkOKUy4K0VdvI7gUFfRAnmpZp0xO1-5EctEKWxKriDOYliNbZB&s=10',
      'demo-listing-marigold': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDVMRwf1d7vghwOuC41EbaBboYVwBSo318DWBm5TLA3DQ-1cz2zA_0Sm-U&s=10',
    }

    return Object.fromEntries(Object.entries(listingsByOwner).map(([email, ownerListings]) => [
      email,
      Array.isArray(ownerListings)
        ? ownerListings.map((listing) => updatedFlowerImages[listing.id]
            ? { ...listing, imageUrl: updatedFlowerImages[listing.id] }
            : listing)
        : ownerListings,
    ]))
  } catch {
    return { [DEMO_FARMER_EMAIL]: farmerSampleListings }
  }
}

const readOrders = () => {
  try {
    const stored = localStorage.getItem(ORDERS_STORAGE_KEY)
    const orders = stored ? JSON.parse(stored) : []
    return Array.isArray(orders) ? orders : []
  } catch {
    return []
  }
}

const makeId = () => globalThis.crypto?.randomUUID?.() ?? `record-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

const ListingsContext = createContext(null)

export const ListingsProvider = ({ children }) => {
  const { currentUser } = useAuth()
  const [listingsByOwner, setListingsByOwner] = useState(readListings)
  const [orders, setOrders] = useState(readOrders)
  const listingsRef = useRef(listingsByOwner)
  const ordersRef = useRef(orders)
  const ownerEmail = currentUser?.email?.toLowerCase() ?? ''
  const listings = useMemo(() => listingsByOwner[ownerEmail] ?? [], [listingsByOwner, ownerEmail])
  const allListings = useMemo(() => Object.values(listingsByOwner).flat(), [listingsByOwner])

  useEffect(() => {
    listingsRef.current = listingsByOwner
  }, [listingsByOwner])

  useEffect(() => {
    ordersRef.current = orders
  }, [orders])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listingsByOwner))
  }, [listingsByOwner])

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  }, [orders])

  const commitListings = (update) => {
    const nextListings = update(listingsRef.current)
    listingsRef.current = nextListings
    setListingsByOwner(nextListings)
  }

  const commitOrders = (update) => {
    const nextOrders = update(ordersRef.current)
    ordersRef.current = nextOrders
    setOrders(nextOrders)
  }

  const addListing = (listing) => {
    const newListing = {
      ...listing,
      id: globalThis.crypto?.randomUUID?.() ?? `listing-${Date.now()}`,
      ownerEmail,
      farmerName: currentUser?.fullName ?? 'Local farmer',
      status: Number(listing.quantity) > 0 ? 'active' : 'sold out',
      activity: 'Listing created',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    commitListings((current) => ({
      ...current,
      [ownerEmail]: [newListing, ...(current[ownerEmail] ?? [])],
    }))
    return newListing
  }

  const updateListing = (listingId, updates) => {
    commitListings((current) => ({
      ...current,
      [ownerEmail]: (current[ownerEmail] ?? []).map((listing) =>
        listing.id === listingId
          ? {
              ...listing,
              ...updates,
              status: Number(updates.quantity) === 0 ? 'sold out' : listing.status === 'sold out' ? 'active' : listing.status,
              activity: 'Listing updated',
              updatedAt: new Date().toISOString(),
            }
          : listing,
      ),
    }))
  }

  const deleteListing = (listingId) => {
    commitListings((current) => ({
      ...current,
      [ownerEmail]: (current[ownerEmail] ?? []).filter((listing) => listing.id !== listingId),
    }))
  }

  const setListingStatus = (listingId, status) => {
    commitListings((current) => ({
      ...current,
      [ownerEmail]: (current[ownerEmail] ?? []).map((listing) =>
        listing.id === listingId
          ? { ...listing, status, quantity: 0, activity: 'Marked sold out', updatedAt: new Date().toISOString() }
          : listing,
      ),
    }))
  }

  const placeOrder = ({ listingId, quantity }) => {
    if (currentUser?.role !== 'buyer') return { error: 'Log in with a buyer account to place an order.' }
    const amount = Number(quantity)
    const ownerEntry = Object.entries(listingsRef.current).find(([, ownerListings]) =>
      ownerListings.some((listing) => listing.id === listingId),
    )
    const listing = ownerEntry?.[1].find((item) => item.id === listingId)

    if (!listing || listing.status !== 'active' || Number(listing.quantity) <= 0) {
      return { error: 'This product is sold out or no longer available.' }
    }
    if (!Number.isFinite(amount) || amount <= 0) return { error: 'Enter a quantity greater than zero.' }
    if (listing.unit !== 'kg' && !Number.isInteger(amount)) return { error: 'Use a whole number for bunches or packets.' }
    if (amount > Number(listing.quantity)) return { error: `Only ${listing.quantity} ${listing.unit} are currently available.` }
    if (listing.harvestDate > new Date().toISOString().slice(0, 10)) {
      return { error: 'This harvest is not available yet. Submit a pre-order request instead.' }
    }

    const [farmerEmail] = ownerEntry
    const remaining = Number(listing.quantity) - amount
    const now = new Date().toISOString()
    const order = {
      id: makeId(),
      type: 'regular',
      status: 'pending',
      listingId,
      productName: listing.productName,
      category: listing.category,
      farmerEmail,
      farmerName: listing.farmerName ?? farmerDisplayName({ ...listing, ownerEmail: farmerEmail }),
      buyerEmail: currentUser.email.toLowerCase(),
      buyerName: currentUser.fullName,
      buyerDistrict: currentUser.district,
      quantity: amount,
      unit: listing.unit,
      pricePerUnit: Number(listing.price),
      totalPrice: amount * Number(listing.price),
      location: listing.location,
      district: listing.district,
      createdAt: now,
    }

    commitListings((current) => ({
      ...current,
      [farmerEmail]: current[farmerEmail].map((item) => item.id === listingId
        ? {
            ...item,
            quantity: remaining,
            status: remaining === 0 ? 'sold out' : 'active',
            activity: `Order placed · ${order.productName}`,
            updatedAt: now,
          }
        : item),
    }))
    commitOrders((current) => [order, ...current])
    return { order }
  }

  const placePreOrder = ({ listingId, quantity, proposedPrice, expectedDate }) => {
    if (currentUser?.role !== 'buyer') return { error: 'Log in with a buyer account to request a pre-order.' }
    const amount = Number(quantity)
    const price = Number(proposedPrice)
    const listing = Object.values(listingsRef.current).flat().find((item) => item.id === listingId)

    if (!listing || listing.status !== 'active' || Number(listing.quantity) <= 0) {
      return { error: 'This product is no longer accepting requests.' }
    }
    if (listing.harvestDate <= new Date().toISOString().slice(0, 10)) {
      return { error: 'This harvest is available now. Place a regular order instead.' }
    }
    if (!Number.isFinite(amount) || amount <= 0) return { error: 'Enter a quantity greater than zero.' }
    if (listing.unit !== 'kg' && !Number.isInteger(amount)) return { error: 'Use a whole number for bunches or packets.' }
    if (!Number.isFinite(price) || price <= 0) return { error: 'Enter a proposed price greater than zero.' }
    if (!expectedDate || expectedDate < listing.harvestDate || expectedDate <= new Date().toISOString().slice(0, 10)) {
      return { error: 'Choose a future date on or after the expected harvest date.' }
    }

    const farmerEmail = listing.ownerEmail?.toLowerCase() ?? ''
    const now = new Date().toISOString()
    const request = {
      id: makeId(),
      type: 'preorder',
      status: 'pending',
      listingId,
      productName: listing.productName,
      category: listing.category,
      farmerEmail,
      farmerName: listing.farmerName ?? farmerDisplayName(listing),
      buyerEmail: currentUser.email.toLowerCase(),
      buyerName: currentUser.fullName,
      buyerDistrict: currentUser.district,
      quantity: amount,
      unit: listing.unit,
      pricePerUnit: price,
      totalPrice: amount * price,
      expectedDate,
      location: listing.location,
      district: listing.district,
      createdAt: now,
      commitmentNote: 'Simulated request; not a legally binding contract.',
    }
    commitOrders((current) => [request, ...current])
    return { order: request }
  }

  const updateOrderStatus = (orderId, status) => {
    const order = ordersRef.current.find((item) => item.id === orderId)
    if (!order || currentUser?.role !== 'farmer' || order.farmerEmail !== currentUser.email.toLowerCase()) {
      return { error: 'This order is not available to your farmer account.' }
    }

    const allowed = order.type === 'regular'
      ? (order.status === 'pending' && ['accepted', 'rejected'].includes(status))
        || (order.status === 'accepted' && status === 'completed')
      : order.type === 'preorder' && order.status === 'pending' && ['accepted', 'rejected'].includes(status)
    if (!allowed) return { error: 'That status change is not available.' }

    if (order.type === 'regular' && status === 'rejected') {
      commitListings((current) => {
        const ownerListings = current[order.farmerEmail] ?? []
        return {
          ...current,
          [order.farmerEmail]: ownerListings.map((listing) => listing.id === order.listingId
            ? {
                ...listing,
                quantity: Number(listing.quantity) + order.quantity,
                status: 'active',
                activity: `Rejected order · stock released`,
                updatedAt: new Date().toISOString(),
              }
            : listing),
        }
      })
    }

    commitOrders((current) => current.map((item) => item.id === orderId
      ? { ...item, status, respondedAt: new Date().toISOString() }
      : item))
    return { order: { ...order, status } }
  }

  return (
    <ListingsContext.Provider value={{
      listings,
      allListings,
      orders,
      addListing,
      updateListing,
      deleteListing,
      setListingStatus,
      placeOrder,
      placePreOrder,
      updateOrderStatus,
    }}>
      {children}
    </ListingsContext.Provider>
  )
}

export const useListings = () => {
  const context = useContext(ListingsContext)
  if (!context) throw new Error('useListings must be used within ListingsProvider')
  return context
}
