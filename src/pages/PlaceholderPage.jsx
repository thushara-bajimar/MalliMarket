import Badge from '../components/Badge.jsx'
import Card from '../components/Card.jsx'
import { useLocation } from 'react-router-dom'

const PlaceholderPage = ({ title, audience = 'Public page' }) => {
  const { state } = useLocation()

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {state?.registrationSuccess && (
          <p className="mb-5 rounded-xl bg-leaf-50 px-4 py-3 text-sm font-medium text-leaf-800" role="status">
            {state.registrationSuccess}
          </p>
        )}
        <Badge tone="neutral">{audience}</Badge>
        <h1 className="mt-4 wrap-break-word text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
          {title}
        </h1>
        <Card className="mt-6 p-5 sm:p-7">
          <p className="text-base font-semibold text-ink-900">Coming in a later stage</p>
          <p className="mt-2 text-sm leading-6 text-ink-500">
            This page is part of the MalliMarket application structure and will be implemented in a later development stage.
          </p>
        </Card>
      </div>
    </div>
  )
}

export default PlaceholderPage
