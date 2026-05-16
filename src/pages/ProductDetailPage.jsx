import React, { useEffect, useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAds } from '../context/AdsContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../utils/helpers'
import { CATEGORY_LABELS, CATEGORY_EMOJIS } from '../data/categories'
import Spinner from '../components/common/Spinner'
import ProductCard from '../components/common/ProductCard'
import './ProductDetailPage.css'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { ads } = useAds()
  const { user } = useAuth()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showPhone, setShowPhone] = useState(false)

  useEffect(() => {
    const fromContext = ads.find(a => a.id === id)
    if (fromContext) {
      setProduct(fromContext)
      setLoading(false)
      return
    }
    //fetch directly if not in context (direct URL visit)
    const fetchProduct = async () => {
      try {
        const snap = await getDoc(doc(db, 'ads', id))
        if (snap.exists()) {
          setProduct({
            id: snap.id,
            ...snap.data(),
            createdAt: snap.data().createdAt?.toDate?.()?.toLocaleDateString('en-IN') || 'Today',
          })
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id, ads])

  //related ads, same category
  const relatedAds = useMemo(() => {
    if (!product) return []
    return ads
      .filter(a => a.category === product.category && a.id !== id)
      .slice(0, 4)
  }, [ads, product, id])

  if (loading) return <Spinner fullPage />

  if (!product) {
    return (
      <div className="detail-notfound">
        <span>😕</span>
        <h2>Ad not found</h2>
        <p>This ad may have been removed.</p>
        <button onClick={() => navigate('/')} className="detail-back-btn">Go Home</button>
      </div>
    )
  }

  const sellerName = product.sellerName || 'OLX User'
  const sellerInitial = sellerName[0]?.toUpperCase() || 'U'
  const phone = product.phone || '+91 98765 43210'

  return (
    <div className="detail-page container">
      {/* Breadcrumb */}
      <div className="detail-breadcrumb">
        <button onClick={() => navigate('/')} className="detail-breadcrumb-link">Home</button>
        <span> › </span>
        <button onClick={() => navigate(`/?cat=${product.category}`)} className="detail-breadcrumb-link">
          {CATEGORY_LABELS[product.category] || product.category}
        </button>
        <span> › </span>
        <span className="detail-breadcrumb-current">{product.title}</span>
      </div>

      <div className="detail-layout">
        {/* ── Left: Image + Details ─────────────────── */}
        <div className="detail-left">
          {/* Image */}
          <div className="detail-img-wrap">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.title} className="detail-img" />
            ) : (
              <div className="detail-img-placeholder">
                <span>{CATEGORY_EMOJIS[product.category] || '📦'}</span>
              </div>
            )}
          </div>

          {/* Details card */}
          <div className="detail-card">
            <h2 className="detail-section-title">Details</h2>
            <div className="detail-info-grid">
              <div className="detail-info-row">
                <span className="detail-info-key">Category</span>
                <span className="detail-info-val">{CATEGORY_LABELS[product.category] || product.category}</span>
              </div>
              {product.brand && (
                <div className="detail-info-row">
                  <span className="detail-info-key">Brand</span>
                  <span className="detail-info-val">{product.brand}</span>
                </div>
              )}
              {product.condition && (
                <div className="detail-info-row">
                  <span className="detail-info-key">Condition</span>
                  <span className="detail-info-val">{product.condition}</span>
                </div>
              )}
              <div className="detail-info-row">
                <span className="detail-info-key">Location</span>
                <span className="detail-info-val">{product.location || '—'}</span>
              </div>
              <div className="detail-info-row">
                <span className="detail-info-key">Posted On</span>
                <span className="detail-info-val">{product.createdAt}</span>
              </div>
              <div className="detail-info-row">
                <span className="detail-info-key">Phone</span>
                <span className="detail-info-val">{phone}</span>
              </div>
            </div>
          </div>

          {/* Description card */}
          <div className="detail-card">
            <h2 className="detail-section-title">Description</h2>
            <p className="detail-desc">{product.description}</p>
          </div>
        </div>

        {/* ── Right: Price + Seller ─────────────────── */}
        <div className="detail-right">
          {/* Price card */}
          <div className="detail-price-card">
            <div className="detail-price">{formatPrice(product.price)}</div>
            <h1 className="detail-title">{product.title}</h1>
            <div className="detail-location-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>{product.location || 'India'}</span>
              <span className="detail-date">{product.createdAt}</span>
            </div>
          </div>

          {/* Seller card */}
          <div className="detail-seller-card">
            <h2 className="detail-section-title">Seller Information</h2>
            <div className="detail-seller-row">
              <div className="detail-seller-avatar">{sellerInitial}</div>
              <div>
                <div className="detail-seller-name">{sellerName}</div>
                <div className="detail-seller-badge">Member since 2024</div>
              </div>
            </div>
            <div className="detail-seller-actions">
              {/* Show Phone */}
              <button
                className="detail-btn detail-btn--phone"
                onClick={() => {
                  if (!user) navigate('/login')
                  else setShowPhone(true)
                }}
              >
                {showPhone ? (
                  <span>📞 {phone}</span>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.63 19a19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-2.93-7.22A2 2 0 0 1 4.68 4h3a2 2 0 0 1 2 1.72A12.84 12.84 0 0 0 10.4 8.35a2 2 0 0 1-.45 2.11L8.09 12.3a16 16 0 0 0 6 6l1.84-1.84a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.63.69A2 2 0 0 1 22 18.92z"/>
                    </svg>
                    Show Phone Number
                  </>
                )}
              </button>

              {/* Chat */}
              <button
                className="detail-btn detail-btn--chat"
                onClick={() => { if (!user) navigate('/login') }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                Chat with Seller
              </button>
            </div>

            {/* Safety tip */}
            <div className="detail-safety">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>Safety tip: Meet seller at a safe public place</span>
            </div>
          </div>

          {/* Post Ad CTA */}
          <div className="detail-post-cta">
            <p>Want to sell something?</p>
            <button className="detail-post-btn" onClick={() => navigate('/post-ad')}>
              + POST YOUR AD FREE
            </button>
          </div>
        </div>
      </div>

      {/* ── Related Ads ──────────────────────────────── */}
      {relatedAds.length > 0 && (
        <section className="detail-related">
          <h2 className="detail-related-title">Related Ads</h2>
          <div className="detail-related-grid">
            {relatedAds.map(ad => (
              <ProductCard key={ad.id} ad={ad} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
