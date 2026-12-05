/* eslint-disable react/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import { DEMO_FARMER_EMAIL, farmerSampleListings } from '../data/farmerSampleListings.js'

const STORAGE_KEY = 'mallimarket-listings'

const readListings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return { [DEMO_FARMER_EMAIL]: farmerSampleListings }
    const listingsByOwner = JSON.parse(stored)
    return listingsByOwner && typeof listingsByOwner === 'object' ? listingsByOwner : {}
  } catch {
    return { [DEMO_FARMER_EMAIL]: farmerSampleListings }
  }
}

const ListingsContext = createContext(null)

export const ListingsProvider = ({ children }) => {
  const { currentUser } = useAuth()
  const [listingsByOwner, setListingsByOwner] = useState(readListings)
  const ownerEmail = currentUser?.email?.toLowerCase() ?? ''
  const listings = useMemo(() => listingsByOwner[ownerEmail] ?? [], [listingsByOwner, ownerEmail])
  const allListings = useMemo(() => Object.values(listingsByOwner).flat(), [listingsByOwner])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listingsByOwner))
  }, [listingsByOwner])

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
    setListingsByOwner((current) => ({
      ...current,
      [ownerEmail]: [newListing, ...(current[ownerEmail] ?? [])],
    }))
    return newListing
  }

  const updateListing = (listingId, updates) => {
    setListingsByOwner((current) => ({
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
    setListingsByOwner((current) => ({
      ...current,
      [ownerEmail]: (current[ownerEmail] ?? []).filter((listing) => listing.id !== listingId),
    }))
  }

  const setListingStatus = (listingId, status) => {
    setListingsByOwner((current) => ({
      ...current,
      [ownerEmail]: (current[ownerEmail] ?? []).map((listing) =>
        listing.id === listingId
          ? { ...listing, status, quantity: 0, activity: 'Marked sold out', updatedAt: new Date().toISOString() }
          : listing,
      ),
    }))
  }

  return (
    <ListingsContext.Provider value={{ listings, allListings, addListing, updateListing, deleteListing, setListingStatus }}>
      {children}
    </ListingsContext.Provider>
  )
}

export const useListings = () => {
  const context = useContext(ListingsContext)
  if (!context) throw new Error('useListings must be used within ListingsProvider')
  return context
}
