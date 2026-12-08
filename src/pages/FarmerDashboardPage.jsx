import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import LoadingIndicator from '../components/LoadingIndicator.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'

const formatDate = (dateValue) => new Date(dateValue).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
})

const weatherLocations = {
  Udupi: { latitude: 13.3409, longitude: 74.7421, label: 'Udupi' },
  'Dakshina Kannada': { latitude: 12.9141, longitude: 74.856, label: 'Mangaluru, Dakshina Kannada' },
}

const weatherDescription = (code) => {
  if (code === 0) return 'Clear sky'
  if ([1, 2, 3].includes(code)) return ({ 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast' })[code]
  if ([45, 48].includes(code)) return 'Fog'
  if ([51, 53, 55].includes(code)) return 'Drizzle'
  if ([56, 57].includes(code)) return 'Freezing drizzle'
  if ([61, 63, 65].includes(code)) return 'Rain'
  if ([66, 67].includes(code)) return 'Freezing rain'
  if ([71, 73, 75, 77].includes(code)) return 'Snow or snow grains'
  if ([80, 81, 82].includes(code)) return 'Rain showers'
  if ([85, 86].includes(code)) return 'Snow showers'
  if (code === 95) return 'Thunderstorm'
  if ([96, 99].includes(code)) return 'Thunderstorm with hail'
  return 'Condition unavailable'
}

const formatForecastDay = (dateValue) => new Date(`${dateValue}T12:00:00`).toLocaleDateString('en-IN', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

const FarmerDashboardPage = () => {
  const { currentUser } = useAuth()
  const { listings, orders } = useListings()
  const [selectedDistrict, setSelectedDistrict] = useState(
    currentUser?.district === 'Dakshina Kannada' ? 'Dakshina Kannada' : 'Udupi',
  )
  const [weather, setWeather] = useState(null)
  const [weatherLoading, setWeatherLoading] = useState(true)
  const [weatherError, setWeatherError] = useState('')
  const [weatherRefresh, setWeatherRefresh] = useState(0)
  const activeListings = listings.filter((listing) => listing.status === 'active')
  const quantityByUnit = activeListings.reduce((totals, listing) => {
    totals[listing.unit] = (totals[listing.unit] ?? 0) + Number(listing.quantity)
    return totals
  }, {})
  const availableQuantity = Object.entries(quantityByUnit)
    .map(([unit, quantity]) => `${quantity} ${unit}`)
    .join(' · ') || '0'
  const farmerOrders = orders.filter((order) => order.farmerEmail === currentUser?.email?.toLowerCase())
  const pendingOrders = farmerOrders.filter((order) => order.type === 'regular' && order.status === 'pending').length
  const pendingPreorders = farmerOrders.filter((order) => order.type === 'preorder' && order.status === 'pending').length
  const completedOrders = farmerOrders.filter((order) => order.type === 'regular' && order.status === 'completed').length
  const interestByProduct = farmerOrders.reduce((totals, order) => {
    const current = totals[order.listingId] ?? { name: order.productName, count: 0 }
    current.count += 1
    totals[order.listingId] = current
    return totals
  }, {})
  const topInterest = Object.values(interestByProduct).sort((first, second) => second.count - first.count).slice(0, 3)
  const recentListings = [...listings]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 4)

  useEffect(() => {
    const location = weatherLocations[selectedDistrict]
    const controller = new AbortController()

    const fetchWeather = async () => {
      setWeatherLoading(true)
      setWeatherError('')

      try {
        const parameters = new URLSearchParams({
          latitude: String(location.latitude),
          longitude: String(location.longitude),
          current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
          daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
          forecast_days: '4',
          timezone: 'auto',
        })
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${parameters}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`Weather service returned ${response.status}.`)

        const data = await response.json()
        const current = data?.current
        const daily = data?.daily
        const validCurrent = Number.isFinite(current?.temperature_2m)
          && Number.isFinite(current?.weather_code)
        const validDaily = Array.isArray(daily?.time)
          && Array.isArray(daily?.temperature_2m_max)
          && Array.isArray(daily?.temperature_2m_min)
          && Array.isArray(daily?.weather_code)
          && daily.time.length > 0
          && daily.time.length === daily.temperature_2m_max.length
          && daily.time.length === daily.temperature_2m_min.length
          && daily.time.length === daily.weather_code.length
          && daily.time.every((date, index) => typeof date === 'string'
            && Number.isFinite(daily.temperature_2m_max[index])
            && Number.isFinite(daily.temperature_2m_min[index])
            && Number.isFinite(daily.weather_code[index]))

        if (!validCurrent || !validDaily) throw new Error('Weather service returned incomplete weather data.')
        setWeather({ current, daily })
      } catch (error) {
        if (error.name !== 'AbortError') {
          setWeather(null)
          setWeatherError(error.message || 'Weather could not be loaded. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) setWeatherLoading(false)
      }
    }

    fetchWeather()
    return () => controller.abort()
  }, [selectedDistrict, weatherRefresh])

  const stats = [
    { label: 'Active listings', value: activeListings.length, note: 'Currently offered by you' },
    { label: 'Available produce', value: availableQuantity, note: 'Active quantity, grouped by unit' },
    { label: 'Pending orders', value: pendingOrders, note: 'Awaiting your response' },
    { label: 'Pending pre-orders', value: pendingPreorders, note: 'Simulated future-harvest requests' },
    { label: 'Completed orders', value: completedOrders, note: 'Orders marked fulfilled' },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge>Farmer workspace</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Welcome, {currentUser?.fullName || 'Farmer'}
          </h1>
          <p className="mt-2 text-sm text-ink-500">Here’s a simple overview of your produce and marketplace activity.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button as={Link} to="/farmer/listings">Manage my listings</Button>
          <Button as={Link} to="/farmer/orders" variant="secondary">Review orders</Button>
        </div>
      </div>

      <section aria-label="Farmer statistics" className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <Card className="p-5" key={stat.label}>
            <p className="text-sm font-medium text-ink-500">{stat.label}</p>
            <p className="mt-2 wrap-break-word text-2xl font-semibold tracking-tight text-ink-900">{stat.value}</p>
            <p className="mt-1 text-xs text-ink-500">{stat.note}</p>
          </Card>
        ))}
      </section>

      <Card className="mt-6 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            description="Current conditions and a short forecast for a representative coastal location. Weather can change and does not guarantee harvest outcomes."
            eyebrow="Open-Meteo live forecast"
            title="Local weather"
          />
          <div className="flex flex-col gap-2 sm:min-w-64 sm:flex-row sm:items-end">
            <div className="grid flex-1 gap-1.5">
              <label className="text-sm font-semibold text-ink-900" htmlFor="farmer-weather-district">Location</label>
              <select
                className="min-h-11 w-full rounded-xl border border-soil-200 bg-white px-3.5 text-sm text-ink-900 outline-none focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100"
                id="farmer-weather-district"
                onChange={(event) => setSelectedDistrict(event.target.value)}
                value={selectedDistrict}
              >
                <option>Udupi</option>
                <option>Dakshina Kannada</option>
              </select>
            </div>
            <Button
              disabled={weatherLoading}
              onClick={() => setWeatherRefresh((refresh) => refresh + 1)}
              variant="secondary"
            >
              Refresh
            </Button>
          </div>
        </div>

        <div aria-live="polite" className="mt-5" role="status">
          {weatherLoading ? (
            <LoadingIndicator label={`Loading weather for ${weatherLocations[selectedDistrict].label}…`} />
          ) : weatherError ? (
            <div className="flex flex-col items-start gap-3 rounded-xl bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-6 text-red-800" role="alert">Weather unavailable: {weatherError}</p>
              <Button onClick={() => setWeatherRefresh((refresh) => refresh + 1)} size="sm" variant="secondary">Retry</Button>
            </div>
          ) : weather ? (
            <>
              <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="rounded-xl bg-leaf-50 p-4 sm:p-5">
                  <p className="text-sm font-semibold text-leaf-800">{weatherLocations[selectedDistrict].label}</p>
                  <p className="mt-3 text-4xl font-semibold tracking-tight text-ink-900">{Math.round(weather.current.temperature_2m)}°C</p>
                  <p className="mt-1 text-sm font-medium text-ink-700">{weatherDescription(weather.current.weather_code)}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-leaf-200 pt-4 text-sm">
                    <div><dt className="text-xs text-ink-500">Feels like</dt><dd className="mt-1 font-semibold text-ink-900">{Number.isFinite(weather.current.apparent_temperature) ? `${Math.round(weather.current.apparent_temperature)}°C` : '—'}</dd></div>
                    <div><dt className="text-xs text-ink-500">Humidity</dt><dd className="mt-1 font-semibold text-ink-900">{Number.isFinite(weather.current.relative_humidity_2m) ? `${Math.round(weather.current.relative_humidity_2m)}%` : '—'}</dd></div>
                    <div><dt className="text-xs text-ink-500">Wind</dt><dd className="mt-1 font-semibold text-ink-900">{Number.isFinite(weather.current.wind_speed_10m) ? `${Math.round(weather.current.wind_speed_10m)} km/h` : '—'}</dd></div>
                    <div><dt className="text-xs text-ink-500">Precipitation now</dt><dd className="mt-1 font-semibold text-ink-900">{Number.isFinite(weather.current.precipitation) ? `${weather.current.precipitation} mm` : '—'}</dd></div>
                  </dl>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink-900">4-day forecast</h3>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {weather.daily.time.map((date, index) => {
                      const rainChance = weather.daily.precipitation_probability_max?.[index]
                      return (
                        <div className="rounded-xl border border-soil-200 bg-white p-3" key={date}>
                          <p className="text-xs font-semibold text-ink-700">{formatForecastDay(date)}</p>
                          <p className="mt-3 text-xs text-ink-500">{weatherDescription(weather.daily.weather_code[index])}</p>
                          <p className="mt-2 text-sm font-semibold text-ink-900">{Math.round(weather.daily.temperature_2m_min[index])}° / {Math.round(weather.daily.temperature_2m_max[index])}°C</p>
                          <p className="mt-2 text-xs text-ink-500">Rain chance: {Number.isFinite(rainChance) ? `${Math.round(rainChance)}%` : '—'}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-ink-500">Forecast provided by <a className="font-medium text-leaf-700 underline hover:text-leaf-900" href="https://open-meteo.com/" rel="noreferrer" target="_blank">Open-Meteo</a>. Representative coordinates: {weatherLocations[selectedDistrict].latitude}, {weatherLocations[selectedDistrict].longitude}.</p>
            </>
          ) : (
            <p className="text-sm text-ink-500">No weather data is available right now.</p>
          )}
        </div>
      </Card>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-5 sm:p-6">
          <SectionHeading
            description="Recent updates to your listings."
            title="Recent activity"
            action={<Button as={Link} size="sm" to="/farmer/listings" variant="ghost">View listings</Button>}
          />
          {recentListings.length ? (
            <ul className="mt-5 divide-y divide-soil-100">
              {recentListings.map((listing) => (
                <li className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0" key={listing.id}>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{listing.activity || 'Listing available'} · {listing.productName}</p>
                    <p className="mt-1 text-xs text-ink-500">{listing.location}, {listing.district}</p>
                  </div>
                  <span className="text-xs text-ink-500">{formatDate(listing.updatedAt)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState className="py-8" description="Add a listing to start tracking updates here." title="No activity yet" />
          )}
        </Card>

        <Card className="bg-soil-50 p-5 sm:p-6">
          <p className="text-sm font-semibold text-ink-900">Marketplace overview</p>
          <p className="mt-2 text-sm leading-6 text-ink-500">
            {/* Orders, request statuses and inventory changes are saved in this browser demo. No payment is collected. */}
          </p>
          <div className="mt-5 border-t border-soil-200 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Your district</p>
            <p className="mt-1 font-semibold text-ink-900">{currentUser?.district || 'Coastal Karnataka'}</p>
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-5 sm:p-6">
        <SectionHeading
          description={`${farmerOrders.length} total order or pre-order record${farmerOrders.length === 1 ? '' : 's'} across your listings. This is recorded demo activity, not a forecast.`}
          title="Buyer interest"
        />
        {topInterest.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topInterest.map((item) => (
              <li className="rounded-xl bg-soil-50 px-4 py-3" key={item.name}>
                <p className="font-semibold text-ink-900">{item.name}</p>
                <p className="mt-1 text-sm text-ink-500">{item.count} recorded order{item.count === 1 ? '' : 's'} or request{item.count === 1 ? '' : 's'}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-ink-500">No buyer orders or requests have been recorded for your listings yet.</p>
        )}
      </Card>
    </div>
  )
}

export default FarmerDashboardPage
