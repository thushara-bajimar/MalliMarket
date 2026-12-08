import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthFormShell from '../components/AuthFormShell.jsx'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import { demoLoginDetails, useAuth } from '../context/AuthContext.jsx'

const dashboardFor = (role) => `/${role}/dashboard`
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const LoginPage = () => {
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFormError('')
  }

  const fillDemo = (email) => {
    setValues({ email, password: demoLoginDetails.password })
    setErrors({})
    setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!emailPattern.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!values.password) nextErrors.password = 'Enter your password.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const result = login(values.email, values.password)
    if (result.error) {
      setFormError(result.error)
      return
    }

    navigate(dashboardFor(result.user.role), { replace: true })
  }

  return (
    <AuthFormShell
      description="Use a demo account or the account you registered in this browser."
      eyebrow="Welcome back"
      title="Log in to MalliMarket"
    >
      <form className="grid gap-4" noValidate onSubmit={handleSubmit}>
        {formError && <p className="rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-800" role="alert">{formError}</p>}
        <Input autoComplete="email" error={errors.email} id="login-email" label="Email address" name="email" onChange={updateField} placeholder="you@example.com" type="email" value={values.email} />
        <Input autoComplete="current-password" error={errors.password} id="login-password" label="Password" name="password" onChange={updateField} type="password" value={values.password} />
        <Button className="mt-1 w-full" type="submit">Log in</Button>
      </form>

      <div className="mt-6 border-t border-soil-100 pt-5">
        <p className="text-sm font-semibold text-ink-900">Try a demo role</p>
        <p className="mt-1 text-xs leading-5 text-ink-500">Demo password: <span className="font-semibold">{demoLoginDetails.password}</span></p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {demoLoginDetails.accounts.map(({ email, role }) => (
            <Button className="w-full capitalize" key={role} onClick={() => fillDemo(email)} size="sm" variant="secondary">
              {role}
            </Button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-ink-500">
        New to MalliMarket? <Link className="font-semibold text-leaf-700 hover:text-leaf-900" to="/register">Create an account</Link>
      </p>
      <p className="mt-5 rounded-lg bg-soil-50 px-3 py-2.5 text-xs leading-5 text-ink-500">
        {/* Demo only: account details are stored in this browser. Do not use real or reused passwords; this is not secure authentication. */}
      </p>
    </AuthFormShell>
  )
}

export default LoginPage
