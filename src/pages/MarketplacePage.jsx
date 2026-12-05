import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Input from '../components/Input.jsx'
import MarketplaceProductCard from '../components/MarketplaceProductCard.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const categories = ['Flowers', 'Aromatic Plants', 'Medicinal Plants', 'Other']
const selectClass = 'min-h-11 w-full rounded-xl border border-soil-200 bg-white px-3.5 text-sm text-ink-900 outline-none focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100'

const MarketplacePage = () => {
  const { allListings } = useListings()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [district, setDistrict] = useState('all')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sort, setSort] = useState('newest')

  const filteredListings = useMemo(() => {
    const query = search.trim().toLowerCase()
    const result = allListings.filter((listing) => {
      const matchesSearch = !query || listing.productName.toLowerCase().includes(query)
      const matchesCategory = category === 'all' || listing.category === category
      const matchesDistrict = district === 'all' || listing.district === district
      const matchesMin = minPrice === '' || Number(listing.price) >= Number(minPrice)
      const matchesMax = maxPrice === '' || Number(listing.price) <= Number(maxPrice)
      return matchesSearch && matchesCategory && matchesDistrict && matchesMin && matchesMax
    })

    return result.sort((first, second) => {
      if (sort === 'price-low') return Number(first.price) - Number(second.price)
      if (sort === 'price-high') return Number(second.price) - Number(first.price)
      return new Date(second.createdAt ?? second.updatedAt) - new Date(first.createdAt ?? first.updatedAt)
    })
  }, [allListings, category, district, maxPrice, minPrice, search, sort])

  const resetFilters = () => {
    setSearch('')
    setCategory('all')
    setDistrict('all')
    setMinPrice('')
    setMaxPrice('')
    setSort('newest')
  }

  const hasFilters = search || category !== 'all' || district !== 'all' || minPrice || maxPrice || sort !== 'newest'

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-700">Local produce, more visible</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">Browse the marketplace</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-500">Explore farmer listings across Udupi and Dakshina Kannada. Sample listings and prices are for demonstration, not live market data.</p>
        </div>
        <Link className="text-sm font-semibold text-leaf-700 hover:text-leaf-900" to="/buyer/dashboard">Go to buyer dashboard</Link>
      </div>

      <Card className="mt-6 p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div className="sm:col-span-2 lg:col-span-2">
            <Input id="market-search" label="Search products" name="search" onChange={(event) => setSearch(event.target.value)} placeholder="Search by product name" type="search" value={search} />
          </div>
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-ink-900" htmlFor="market-category">Category</label>
            <select className={selectClass} id="market-category" onChange={(event) => setCategory(event.target.value)} value={category}>
              <option value="all">All categories</option>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-ink-900" htmlFor="market-district">District</label>
            <select className={selectClass} id="market-district" onChange={(event) => setDistrict(event.target.value)} value={district}>
              <option value="all">All districts</option>
              <option>Udupi</option>
              <option>Dakshina Kannada</option>
            </select>
          </div>
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-ink-900" htmlFor="market-sort">Sort by</label>
            <select className={selectClass} id="market-sort" onChange={(event) => setSort(event.target.value)} value={sort}>
              <option value="newest">Newest listings</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-6 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
            <Input id="market-min-price" label="Minimum price (₹)" min="0" name="minPrice" onChange={(event) => setMinPrice(event.target.value)} placeholder="Any" step="0.01" type="number" value={minPrice} />
            <Input id="market-max-price" label="Maximum price (₹)" min="0" name="maxPrice" onChange={(event) => setMaxPrice(event.target.value)} placeholder="Any" step="0.01" type="number" value={maxPrice} />
            <Button className="col-span-2 lg:col-span-1" disabled={!hasFilters} onClick={resetFilters} variant="secondary">Clear filters</Button>
          </div>
        </div>
      </Card>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-sm font-medium text-ink-700">{filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'} found</p>
        <p className="text-xs text-ink-500">Sold-out listings remain visible for price and availability context.</p>
      </div>

      {filteredListings.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredListings.map((listing) => <MarketplaceProductCard key={listing.id} listing={listing} />)}
        </div>
      ) : (
        <Card className="mt-4">
          <EmptyState description="Try another product name or clear some filters to see available listings." title="No listings match these filters" action={<Button onClick={resetFilters} variant="secondary">Clear filters</Button>} />
        </Card>
      )}
    </div>
  )
}

export default MarketplacePage
