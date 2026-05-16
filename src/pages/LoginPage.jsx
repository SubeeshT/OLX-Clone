import React, { useState, useReducer, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateLoginForm, validateRegisterForm } from '../utils/helpers'
import './LoginPage.css'

const formInitial = { displayName: '', email: '', password: '', confirmPassword: '' }

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD': return { ...state, [action.field]: action.value }
    case 'RESET':     return formInitial
    default:          return state
  }
}

export default function LoginPage() {

  const { login, register, user, error, clearError } = useAuth()
  const navigate = useNavigate()

  const [view, setView] = useState('home')
  const [formErrors, setFormErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [form, dispatch] = useReducer(formReducer, formInitial)

  useEffect(() => { if (user) navigate('/') }, [user, navigate])

  useEffect(() => {
    clearError()
    setFormErrors({})
    dispatch({ type: 'RESET' })
  }, [view])

  const handleChange = (field) => (e) => {
    dispatch({ type: 'SET_FIELD', field, value: e.target.value })
    if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: '' }))
  }

  const handleEmailLogin = async (e) => {
    e.preventDefault()
    clearError()
    const errors = validateLoginForm(form)
    if (Object.keys(errors).length > 0) { setFormErrors(errors); return }
    setLoading(true)
    const result = await login(form.email, form.password)
    setLoading(false)
    if (result.success) navigate('/')
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    clearError()
    const errors = validateRegisterForm(form)
    if (Object.keys(errors).length > 0) { setFormErrors(errors); return }
    setLoading(true)
    const result = await register(form.email, form.password, form.displayName)
    setLoading(false)
    if (result.success) navigate('/')
  }

  return (
    <div className="lp-backdrop" onClick={() => navigate('/')}>
      {/* Card stops click propagation so clicking inside doesn't close */}
      <div className="lp-card" onClick={e => e.stopPropagation()}>

        {/* Close button */}
        <button className="lp-close" onClick={() => navigate('/')} aria-label="Close">✕</button>

        {/* ── HOME VIEW: OLX modal style ── */}
        {view === 'home' && (
          <>
            {/* Carousel placeholder — guitar icon like original OLX */}
            <div className="lp-carousel">
              <button className="lp-carousel-arrow lp-carousel-arrow--left">‹</button>
              <div className="lp-carousel-content">
                <div className="lp-guitar-icon">
                  {/* Guitar SVG matching the OLX screenshot exactly */}
                  <svg viewBox="0 0 100 120" width="90" height="110" xmlns="http://www.w3.org/2000/svg">
                    {/* Guitar body */}
                    <ellipse cx="50" cy="90" rx="28" ry="22" fill="#f5c842"/>
                    <ellipse cx="50" cy="90" rx="18" ry="14" fill="#e8b820"/>
                    {/* Sound hole */}
                    <circle cx="50" cy="90" r="7" fill="#c49a10"/>
                    {/* Neck */}
                    <rect x="44" y="30" width="12" height="55" rx="4" fill="#3a2a10"/>
                    {/* Head */}
                    <rect x="40" y="12" width="20" height="22" rx="4" fill="#3a2a10"/>
                    {/* Tuning pegs */}
                    <circle cx="38" cy="16" r="3" fill="#888"/>
                    <circle cx="38" cy="26" r="3" fill="#888"/>
                    <circle cx="62" cy="16" r="3" fill="#888"/>
                    <circle cx="62" cy="26" r="3" fill="#888"/>
                    {/* Strings */}
                    <line x1="47" y1="30" x2="47" y2="78" stroke="#ddd" strokeWidth="0.8"/>
                    <line x1="50" y1="30" x2="50" y2="78" stroke="#ddd" strokeWidth="0.8"/>
                    <line x1="53" y1="30" x2="53" y2="78" stroke="#ddd" strokeWidth="0.8"/>
                    {/* Frets */}
                    <line x1="44" y1="45" x2="56" y2="45" stroke="#888" strokeWidth="1.2"/>
                    <line x1="44" y1="55" x2="56" y2="55" stroke="#888" strokeWidth="1.2"/>
                    <line x1="44" y1="65" x2="56" y2="65" stroke="#888" strokeWidth="1.2"/>
                  </svg>
                </div>
                <h2 className="lp-carousel-title">Help us become one of the safest places<br/>to buy and sell</h2>
                <div className="lp-carousel-dots">
                  <span className="lp-dot lp-dot--active"/>
                  <span className="lp-dot"/>
                  <span className="lp-dot"/>
                </div>
              </div>
              <button className="lp-carousel-arrow lp-carousel-arrow--right">›</button>
            </div>

            {/* Actions */}
            <div className="lp-actions">
              {/* Continue with phone */}
              <button className="lp-btn lp-btn--phone" onClick={() => setView('email')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                  <line x1="12" y1="18" x2="12.01" y2="18"/>
                </svg>
                Continue with phone
              </button>

              {/* Continue as Google (shows user name if available) */}
              <button className="lp-btn lp-btn--google" onClick={() => setView('email')}>
                <div className="lp-google-left">
                  <div className="lp-google-avatar">S</div>
                  <div className="lp-google-text">
                    <span className="lp-google-name">Continue as Subeesh</span>
                    <span className="lp-google-email">subeesht2000@gmail.com ▾</span>
                  </div>
                </div>
                {/* Google G logo */}
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </button>

              <div className="lp-divider"><span>OR</span></div>

              <button className="lp-btn-link" onClick={() => setView('email')}>
                Login with Email
              </button>

              <p className="lp-safety">All your personal details are safe with us.</p>
              <p className="lp-terms">
                If you continue, you are accepting{' '}
                <a href="#" className="lp-terms-link">OLX Terms and Conditions and Privacy Policy</a>
              </p>
            </div>
          </>
        )}

        {/* ── EMAIL LOGIN VIEW ── */}
        {view === 'email' && (
          <div className="lp-form-view">
            <button className="lp-back" onClick={() => setView('home')}>← Back</button>
            <div className="lp-form-logo">
              <svg viewBox="0 0 90 40" width="72" height="32" xmlns="http://www.w3.org/2000/svg">
                <rect width="90" height="40" rx="6" fill="#002f34"/>
                <text x="8" y="30" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="28" fill="#ffce32" letterSpacing="-1">OLX</text>
              </svg>
            </div>
            <h2 className="lp-form-title">Login with Email</h2>

            <form onSubmit={handleEmailLogin} noValidate className="lp-form">
              <div className="lp-field">
                <label className="lp-label">Email</label>
                <input type="email" className={`lp-input ${formErrors.email ? 'lp-input--err' : ''}`}
                  placeholder="Enter your email" value={form.email} onChange={handleChange('email')} autoComplete="email"/>
                {formErrors.email && <span className="lp-err">{formErrors.email}</span>}
              </div>
              <div className="lp-field">
                <label className="lp-label">Password</label>
                <input type="password" className={`lp-input ${formErrors.password ? 'lp-input--err' : ''}`}
                  placeholder="Enter your password" value={form.password} onChange={handleChange('password')} autoComplete="current-password"/>
                {formErrors.password && <span className="lp-err">{formErrors.password}</span>}
              </div>
              {error && <div className="lp-firebase-err">{error}</div>}
              <button type="submit" className="lp-submit" disabled={loading}>
                {loading ? <span className="lp-spinner"/> : 'Login'}
              </button>
            </form>

            <p className="lp-switch-text">
              Don't have an account?{' '}
              <button className="lp-switch-btn" onClick={() => setView('register')}>Register</button>
            </p>
            <p className="lp-terms lp-terms--center">
              If you continue, you are accepting{' '}
              <a href="#" className="lp-terms-link">OLX Terms and Conditions and Privacy Policy</a>
            </p>
          </div>
        )}

        {/* ── REGISTER VIEW ── */}
        {view === 'register' && (
          <div className="lp-form-view">
            <button className="lp-back" onClick={() => setView('email')}>← Back</button>
            <div className="lp-form-logo">
              <svg viewBox="0 0 90 40" width="72" height="32" xmlns="http://www.w3.org/2000/svg">
                <rect width="90" height="40" rx="6" fill="#002f34"/>
                <text x="8" y="30" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="28" fill="#ffce32" letterSpacing="-1">OLX</text>
              </svg>
            </div>
            <h2 className="lp-form-title">Create Account</h2>

            <form onSubmit={handleRegister} noValidate className="lp-form">
              <div className="lp-field">
                <label className="lp-label">Full Name</label>
                <input type="text" className={`lp-input ${formErrors.displayName ? 'lp-input--err' : ''}`}
                  placeholder="Your full name" value={form.displayName} onChange={handleChange('displayName')} autoComplete="name"/>
                {formErrors.displayName && <span className="lp-err">{formErrors.displayName}</span>}
              </div>
              <div className="lp-field">
                <label className="lp-label">Email</label>
                <input type="email" className={`lp-input ${formErrors.email ? 'lp-input--err' : ''}`}
                  placeholder="Enter your email" value={form.email} onChange={handleChange('email')} autoComplete="email"/>
                {formErrors.email && <span className="lp-err">{formErrors.email}</span>}
              </div>
              <div className="lp-field">
                <label className="lp-label">Password</label>
                <input type="password" className={`lp-input ${formErrors.password ? 'lp-input--err' : ''}`}
                  placeholder="Min. 6 characters" value={form.password} onChange={handleChange('password')} autoComplete="new-password"/>
                {formErrors.password && <span className="lp-err">{formErrors.password}</span>}
              </div>
              <div className="lp-field">
                <label className="lp-label">Confirm Password</label>
                <input type="password" className={`lp-input ${formErrors.confirmPassword ? 'lp-input--err' : ''}`}
                  placeholder="Re-enter password" value={form.confirmPassword} onChange={handleChange('confirmPassword')} autoComplete="new-password"/>
                {formErrors.confirmPassword && <span className="lp-err">{formErrors.confirmPassword}</span>}
              </div>
              {error && <div className="lp-firebase-err">{error}</div>}
              <button type="submit" className="lp-submit" disabled={loading}>
                {loading ? <span className="lp-spinner"/> : 'Create Account'}
              </button>
            </form>

            <p className="lp-switch-text">
              Already have an account?{' '}
              <button className="lp-switch-btn" onClick={() => setView('email')}>Login</button>
            </p>
            <p className="lp-terms lp-terms--center">
              If you continue, you are accepting{' '}
              <a href="#" className="lp-terms-link">OLX Terms and Conditions and Privacy Policy</a>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
