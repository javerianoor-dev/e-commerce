import { useState } from 'react'
import { useNavigate, NavLink, useLocation } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from '../components/Logo.jsx'
import './Auth.css'

const EMPTY_FORM = { email: '', password: '' }

function SignIn() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function validate() {
    const newErrors = {}
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.password) newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    if (!validate()) return

    setSubmitting(true)
    // Simulated latency so the loading state is visible — this is a
    // client-only auth demo, there's no real network round trip.
    await new Promise((resolve) => setTimeout(resolve, 500))
    const result = signIn(form)
    setSubmitting(false)

    if (!result.ok) {
      setFormError(result.error)
      return
    }

    const redirectTo = location.state?.from || '/account'
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="auth-page container">
      <div className="auth-card">
        <div className="auth-card-header">
          <Logo size={30} />
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to your Novaura account</p>
        </div>

        {formError && <div className="auth-form-error">{formError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              className={errors.email ? 'has-error' : ''}
            />
            {errors.email && <span className="auth-error">{errors.email}</span>}
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <div className="auth-input-wrap">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                className={errors.password ? 'has-error' : ''}
              />
              <button
                type="button"
                className="auth-password-toggle"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((s) => !s)}
              >
                {showPassword ? <EyeOff size={17} strokeWidth={1.75} /> : <Eye size={17} strokeWidth={1.75} />}
              </button>
            </div>
            {errors.password && <span className="auth-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={submitting}>
            {submitting ? 'Signing In…' : 'Sign In'}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <NavLink to="/signup">Create one</NavLink>
        </p>
      </div>
    </div>
  )
}

export default SignIn
