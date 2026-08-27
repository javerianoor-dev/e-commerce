import { createContext, useContext, useState, useEffect } from 'react'
import { useToast } from './ToastContext.jsx'

const AuthContext = createContext(null)

const USERS_KEY = 'novaura_users'
const SESSION_KEY = 'novaura_session'

// NOTE: This is a frontend-only demo auth system. There is no real backend,
// so "passwords" are obfuscated client-side (not cryptographically hashed)
// purely so a plain password string never sits in localStorage as-is. This
// is fine for a portfolio project but should never be treated as secure —
// a real product needs a server-side auth provider.
function obfuscate(password) {
  return btoa(unescape(encodeURIComponent(password)))
}

function loadUsers() {
  try {
    const saved = localStorage.getItem(USERS_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const { showToast } = useToast()
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
  }, [user])

  function signUp({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase()
    const users = loadUsers()

    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists.' }
    }

    const newUser = { name: name.trim(), email: normalizedEmail, password: obfuscate(password) }
    saveUsers([...users, newUser])
    setUser({ name: newUser.name, email: newUser.email })
    showToast(`Welcome to Novaura, ${newUser.name.split(' ')[0]}!`)
    return { ok: true }
  }

  function signIn({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase()
    const users = loadUsers()
    const match = users.find((u) => u.email === normalizedEmail)

    if (!match || match.password !== obfuscate(password)) {
      return { ok: false, error: 'Incorrect email or password.' }
    }

    setUser({ name: match.name, email: match.email })
    showToast(`Welcome back, ${match.name.split(' ')[0]}!`)
    return { ok: true }
  }

  function logout() {
    setUser(null)
    showToast('You have been signed out')
  }

  const value = {
    user,
    isAuthenticated: Boolean(user),
    signUp,
    signIn,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}
