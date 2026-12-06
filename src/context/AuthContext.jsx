/* eslint-disable react/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'

const SESSION_KEY = 'mallimarket-session'
const USERS_KEY = 'mallimarket-users'
const DEMO_PASSWORD = 'MalliDemo123!'

const demoUsers = [
  { fullName: 'Demo Farmer', email: 'farmer@mallimarket.com', password: DEMO_PASSWORD, role: 'farmer', district: 'Udupi' },
  { fullName: 'Demo Buyer', email: 'buyer@mallimarket.com', password: DEMO_PASSWORD, role: 'buyer', district: 'Dakshina Kannada' },
  { fullName: 'Demo Admin', email: 'admin@mallimarket.com', password: DEMO_PASSWORD, role: 'admin', district: 'Udupi' },
]

const readStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => readStorage(SESSION_KEY, null))
  const [registeredUsers, setRegisteredUsers] = useState(() => readStorage(USERS_KEY, []))
  const [hasLoggedOut, setHasLoggedOut] = useState(false)
  const adminUserOverview = [...demoUsers, ...registeredUsers].map(({ fullName, email, role }) => ({
    fullName,
    email,
    role,
  }))

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
  }, [currentUser])

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers))
  }, [registeredUsers])

  const login = (email, password) => {
    const user = [...demoUsers, ...registeredUsers].find(
      (account) => account.email.toLowerCase() === email.trim().toLowerCase() && account.password === password,
    )

    if (!user) return { error: 'Email or password is incorrect.' }

    const { password: _password, ...profile } = user
    setCurrentUser(profile)
    setHasLoggedOut(false)
    return { user: profile }
  }

  const register = (profile) => {
    const email = profile.email.trim().toLowerCase()
    const emailExists = [...demoUsers, ...registeredUsers].some((user) => user.email.toLowerCase() === email)
    if (emailExists) return { error: 'An account with this email already exists.' }

    const user = { ...profile, email }
    setRegisteredUsers((users) => [...users, user])
    const { password: _password, ...safeProfile } = user
    setCurrentUser(safeProfile)
    setHasLoggedOut(false)
    return { user: safeProfile }
  }

  const logout = () => {
    setCurrentUser(null)
    setHasLoggedOut(true)
  }

  return (
    <AuthContext.Provider value={{ currentUser, hasLoggedOut, adminUserOverview, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export const demoLoginDetails = {
  password: DEMO_PASSWORD,
  accounts: demoUsers.map(({ email, role }) => ({ email, role })),
}
