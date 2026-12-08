import Badge from '../components/Badge.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const roleLabel = (role) => (role === 'farmer' ? 'Farmer' : 'Buyer')

const AdminDashboardPage = () => {
  const { adminUserOverview } = useAuth()
  const marketplaceUsers = adminUserOverview.filter((user) => ['farmer', 'buyer'].includes(user.role))

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div>
        <Badge tone="neutral">Administrator · Read-only</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">Admin dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-500">
          View Farmer and Buyer accounts saved in this browser demo. This overview does not provide real administrative security.
        </p>
      </div>

      <Card className="mt-6 overflow-hidden">
        {marketplaceUsers.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-xl divide-y divide-soil-200 text-left text-sm">
              <thead className="bg-soil-50 text-xs uppercase tracking-wide text-ink-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Full name</th>
                  <th className="px-5 py-3 font-semibold">Email address</th>
                  <th className="px-5 py-3 font-semibold">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soil-100">
                {marketplaceUsers.map((user) => (
                  <tr key={user.email}>
                    <td className="px-5 py-4 font-medium text-ink-900">{user.fullName || 'Unnamed user'}</td>
                    <td className="px-5 py-4 text-ink-700">{user.email}</td>
                    <td className="px-5 py-4">
                      <Badge tone={user.role === 'farmer' ? 'green' : 'neutral'}>{roleLabel(user.role)}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState className="py-8" description="Farmer and buyer accounts will appear here." title="No marketplace users yet" />
        )}
      </Card>

      {/* <p className="mt-4 text-xs leading-5 text-ink-500">User details come from this browser’s demo account data. This page is read-only and does not provide server-side access control.</p> */}
    </div>
  )
}

export default AdminDashboardPage
