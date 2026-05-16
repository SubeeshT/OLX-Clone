import React, { useState, useReducer, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAds } from '../context/AdsContext'
import { useAuth } from '../context/AuthContext'
import { CATEGORIES, LOCATIONS } from '../data/categories'
import { validateAdForm } from '../utils/helpers'
import './PostAdPage.css'


const formInitial = {
  title: '',
  category: '',
  price: '',
  brand: '',
  condition: 'Used',
  description: '',
  location: '',
  phone: '',
}

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value }
    case 'RESET':
      return formInitial
    default:
      return state
  }
}


export default function PostAdPage() {
  const { postAd } = useAds()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [form, dispatch] = useReducer(formReducer, formInitial)
  const [formErrors, setFormErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const [imageFile, setImageFile] = useState(null)       
  const [imagePreview, setImagePreview] = useState(null) 
  const fileInputRef = useRef(null)

  const handleChange = (field) => (e) => {
    dispatch({ type: 'SET_FIELD', field, value: e.target.value })
    if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: '' }))
  }

  const handleImageChange = useCallback((e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      return
    }

    setImageFile(file)

    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result) 
    }
    reader.readAsDataURL(file)
  }, [])

  const removeImage = useCallback(() => {
    setImageFile(null)
    setImagePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const errors = validateAdForm(form)
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setLoading(true)
    const result = await postAd({
      ...form,
      price: Number(form.price),
      userId: user.uid,
      sellerName: user.displayName || user.email,
      sellerEmail: user.email,
      imageUrl: imagePreview || null, 
    })
    setLoading(false)

    if (result.success) {
      setSuccess(true)
      dispatch({ type: 'RESET' })
      setImageFile(null)
      setImagePreview(null)
      setTimeout(() => navigate('/my-ads'), 2000)
    }
  }

  if (success) {
    return (
      <div className="postad-success">
        <div className="postad-success-card">
          <span className="postad-success-icon">🎉</span>
          <h2>Ad Posted Successfully!</h2>
          <p>Your ad is now live. Redirecting to My Ads…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="postad-page container">
      <div className="postad-header">
        <h1 className="postad-title">Post Your Ad</h1>
        <p className="postad-sub">Fill in the details below to list your item for free.</p>
      </div>

      <div className="postad-layout">
        <form className="postad-form" onSubmit={handleSubmit} noValidate>

          {/* ── SECTION: Category ───────────────────── */}
          <div className="postad-section">
            <h2 className="postad-section-title">CHOOSE A CATEGORY *</h2>
            <div className="postad-cat-grid">
              {CATEGORIES.map(cat => (
                <button
                  type="button"
                  key={cat.id}
                  className={`postad-cat-item ${form.category === cat.id ? 'postad-cat-item--active' : ''}`}
                  onClick={() => {
                    dispatch({ type: 'SET_FIELD', field: 'category', value: cat.id })
                    if (formErrors.category) setFormErrors(prev => ({ ...prev, category: '' }))
                  }}
                >
                  <span className="postad-cat-emoji">
                    {['🚗','🏍️','🏢','🖥️','📱','🚕','💼','🪑','👗','🐾','🎸','🔧'][
                      CATEGORIES.findIndex(c => c.id === cat.id)
                    ] || '📦'}
                  </span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
            {formErrors.category && <span className="postad-error">{formErrors.category}</span>}
          </div>

          {/* ── SECTION: Ad Details ─────────────────── */}
          <div className="postad-section">
            <h2 className="postad-section-title">AD DETAILS</h2>

            {/* Title */}
            <div className="postad-field">
              <label className="postad-label">Ad Title *</label>
              <input
                type="text"
                className={`postad-input ${formErrors.title ? 'postad-input--error' : ''}`}
                placeholder="e.g. iPhone 13 Pro Max 256GB"
                value={form.title}
                onChange={handleChange('title')}
                maxLength={70}
              />
              <div className="postad-field-meta">
                {formErrors.title && <span className="postad-error">{formErrors.title}</span>}
                <span className="postad-char-count">{form.title.length}/70</span>
              </div>
            </div>

            {/* Brand */}
            <div className="postad-field">
              <label className="postad-label">Brand / Make</label>
              <input
                type="text"
                className="postad-input"
                placeholder="e.g. Apple, Samsung, Honda"
                value={form.brand}
                onChange={handleChange('brand')}
              />
            </div>

            {/* Condition */}
            <div className="postad-field">
              <label className="postad-label">Condition</label>
              <div className="postad-radio-group">
                {['New', 'Used', 'Refurbished'].map(c => (
                  <label key={c} className="postad-radio-label">
                    <input
                      type="radio"
                      name="condition"
                      value={c}
                      checked={form.condition === c}
                      onChange={handleChange('condition')}
                    />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="postad-field">
              <label className="postad-label">Description *</label>
              <textarea
                className={`postad-textarea ${formErrors.description ? 'postad-input--error' : ''}`}
                placeholder="Include condition, features, reason for selling…"
                value={form.description}
                onChange={handleChange('description')}
                rows={5}
                maxLength={4096}
              />
              {formErrors.description && <span className="postad-error">{formErrors.description}</span>}
            </div>
          </div>

          {/* ── SECTION: Upload Photo ───────────────── */}
          <div className="postad-section">
            <h2 className="postad-section-title">UPLOAD PHOTO</h2>
            <p className="postad-section-sub">Add a photo of your item. Ads with photos get 3x more responses.</p>

            {imagePreview ? (
              <div className="postad-preview-wrap">
                <img src={imagePreview} alt="Preview" className="postad-preview-img" />
                <button type="button" className="postad-remove-img" onClick={removeImage}>
                  ✕ Remove
                </button>
              </div>
            ) : (
              <div
                className="postad-upload-zone"
                onClick={() => fileInputRef.current?.click()}
              >
                <span className="postad-upload-icon">📷</span>
                <p className="postad-upload-text">Click to upload a photo</p>
                <p className="postad-upload-sub">JPG, PNG, WEBP up to 5MB</p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
          </div>

          {/* ── SECTION: Price ──────────────────────── */}
          <div className="postad-section">
            <h2 className="postad-section-title">SET A PRICE *</h2>
            <div className="postad-field">
              <label className="postad-label">Price (₹)</label>
              <div className="postad-price-wrap">
                <span className="postad-price-prefix">₹</span>
                <input
                  type="number"
                  className={`postad-input postad-input--price ${formErrors.price ? 'postad-input--error' : ''}`}
                  placeholder="Enter price"
                  value={form.price}
                  onChange={handleChange('price')}
                  min="1"
                />
              </div>
              {formErrors.price && <span className="postad-error">{formErrors.price}</span>}
            </div>
          </div>

          {/* ── SECTION: Location & Contact ─────────── */}
          <div className="postad-section">
            <h2 className="postad-section-title">CONFIRM YOUR LOCATION *</h2>

            <div className="postad-field">
              <label className="postad-label">Location</label>
              <select
                className={`postad-input postad-select ${formErrors.location ? 'postad-input--error' : ''}`}
                value={form.location}
                onChange={handleChange('location')}
              >
                <option value="">Select your city</option>
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              {formErrors.location && <span className="postad-error">{formErrors.location}</span>}
            </div>

            <div className="postad-field">
              <label className="postad-label">Phone Number (optional)</label>
              <input
                type="tel"
                className="postad-input"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={handleChange('phone')}
                maxLength={10}
              />
            </div>
          </div>

          {/* ── Review & Submit ─────────────────────── */}
          <div className="postad-section">
            <div className="postad-seller-info">
              <div className="postad-seller-avatar">
                {(user?.displayName || user?.email || 'U')[0].toUpperCase()}
              </div>
              <div>
                <strong>{user?.displayName || 'User'}</strong>
                <p>{user?.email}</p>
              </div>
            </div>

            <button type="submit" className="postad-submit-btn" disabled={loading}>
              {loading ? <span className="postad-spinner" /> : 'Post Ad Now'}
            </button>
          </div>
        </form>

        {/* ── Tips sidebar ─────────────────────────── */}
        <aside className="postad-tips">
          <h3 className="postad-tips-title">Tips for a great ad</h3>
          <ul className="postad-tips-list">
            <li>📸 Add clear, well-lit photos</li>
            <li>✍️ Write a detailed description</li>
            <li>💰 Set a fair, competitive price</li>
            <li>📍 Confirm your exact location</li>
            <li>📞 Add a contact number for faster response</li>
          </ul>
        </aside>
      </div>
    </div>
  )
}



