import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthFormShell from '../components/AuthFormShell.jsx'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const initialValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'farmer',
  district: 'Udupi',
  phone: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^(?:\+91[\s-]?)?[6-9]\d{9}$/

const RegisterPage = () => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.fullName.trim()) nextErrors.fullName = 'Enter your full name.'
    if (!values.email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!emailPattern.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!values.password) nextErrors.password = 'Create a password.'
    else if (values.password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    if (!values.confirmPassword) nextErrors.confirmPassword = 'Confirm your password.'
    else if (values.password !== values.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.'
    if (!values.phone.trim()) nextErrors.phone = 'Enter your phone number.'
    else if (!phonePattern.test(values.phone.trim())) nextErrors.phone = 'Enter a valid 10-digit Indian number (optional +91).'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const result = register({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      password: values.password,
      role: values.role,
      district: values.district,
      phone: values.phone.trim(),
    })

    if (result.error) {
      setFormError(result.error)
      return
    }

    navigate(`/${result.user.role}/dashboard`, {
      replace: true,
      state: { registrationSuccess: `Welcome to MalliMarket, ${result.user.fullName}. Your demo account is ready.` },
    })
  }

  return (
    <AuthFormShell
      description="Create a demo account to explore the farmer or buyer experience."
      eyebrow="Join the community"
      title="Create your account"
    >
      <form className="grid gap-4" noValidate onSubmit={handleSubmit}>
        {formError && <p className="rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-800" role="alert">{formError}</p>}
        <Input autoComplete="name" error={errors.fullName} id="register-name" label="Full name" name="fullName" onChange={updateField} placeholder="Your name" value={values.fullName} />
        <Input autoComplete="email" error={errors.email} id="register-email" label="Email address" name="email" onChange={updateField} placeholder="you@example.com" type="email" value={values.email} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input autoComplete="new-password" error={errors.password} hint="At least 8 characters" id="register-password" label="Password" name="password" onChange={updateField} type="password" value={values.password} />
          <Input autoComplete="new-password" error={errors.confirmPassword} id="register-confirm-password" label="Confirm password" name="confirmPassword" onChange={updateField} type="password" value={values.confirmPassword} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-ink-900" htmlFor="register-role">I am a</label>
            <select className="min-h-11 rounded-xl border border-soil-200 bg-white px-3.5 text-sm text-ink-900 outline-none focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100" id="register-role" name="role" onChange={updateField} value={values.role}>
              <option value="farmer">Farmer</option>
              <option value="buyer">Buyer</option>
            </select>
          </div>
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-ink-900" htmlFor="register-district">District</label>
            <select className="min-h-11 rounded-xl border border-soil-200 bg-white px-3.5 text-sm text-ink-900 outline-none focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100" id="register-district" name="district" onChange={updateField} value={values.district}>
              <option>Udupi</option>
              <option>Dakshina Kannada</option>
            </select>
          </div>
        </div>
        <Input autoComplete="tel" error={errors.phone} id="register-phone" label="Phone number" name="phone" onChange={updateField} placeholder="98765 43210" type="tel" value={values.phone} />
        <Button className="mt-1 w-full" type="submit">Create account</Button>
      </form>
      <p className="mt-5 text-center text-sm text-ink-500">
        Already registered? <Link className="font-semibold text-leaf-700 hover:text-leaf-900" to="/login">Log in</Link>
      </p>
      <p className="mt-5 rounded-lg bg-soil-50 px-3 py-2.5 text-xs leading-5 text-ink-500">
        {/* Demo only: account details, including the demo password, are stored in this browser. Do not enter real or reused passwords; this is not secure authentication. */}
      </p>
    </AuthFormShell>
  )
}

export default RegisterPage
