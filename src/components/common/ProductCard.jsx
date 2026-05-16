import React, { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatPrice, truncate } from '../../utils/helpers'
import { CATEGORY_EMOJIS } from '../../data/categories'
import './ProductCard.css'

export default function ProductCard({ ad }) {
  const navigate = useNavigate()

  const handleClick = useCallback(() => {
    navigate(`/product/${ad.id}`)
  }, [ad.id, navigate])

  const imgSrc = ad.imageUrl || null

  return (
    <div className="product-card" onClick={handleClick}>
      {/* Featured badge */}
      {ad.featured && <span className="product-card__badge">FEATURED</span>}
      {ad.elite && <span className="product-card__badge product-card__badge--elite">👑 ELITE</span>}

      {/* Image */}
      <div className="product-card__img-wrap">
        {imgSrc ? (
          <img src={imgSrc} alt={ad.title} className="product-card__img" loading="lazy" />
        ) : (
          <div className="product-card__img-placeholder">
            <span>{CATEGORY_EMOJIS[ad.category] || '📦'}</span>
          </div>
        )}
        {/* Wishlist heart */}
        <button
          className="product-card__heart"
          onClick={(e) => { e.stopPropagation() }}
          aria-label="Add to wishlist"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="product-card__info">
        <div className="product-card__price">{formatPrice(ad.price)}</div>
        <div className="product-card__title">{truncate(ad.title, 50)}</div>
        <div className="product-card__meta">
          <span className="product-card__location">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            {ad.location || 'India'}
          </span>
          <span className="product-card__date">{ad.createdAt || 'Today'}</span>
        </div>
      </div>
    </div>
  )
}
