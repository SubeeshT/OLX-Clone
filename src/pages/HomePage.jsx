import React, { useState, useMemo, useCallback, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAds } from '../context/AdsContext'
import { CATEGORIES, CATEGORY_EMOJIS } from '../data/categories'
import ProductCard from '../components/common/ProductCard'
import Spinner from '../components/common/Spinner'
import './HomePage.css'

export default function HomePage() {
  const { ads, loading } = useAds()
  const location = useLocation()
  const navigate = useNavigate()

  const params = new URLSearchParams(location.search)
  const searchQuery = params.get('search') || ''
  const categoryFilter = params.get('cat') || ''

  const [activeCategory, setActiveCategory] = useState(categoryFilter)
  const [searchTerm, setSearchTerm] = useState(searchQuery)

  useEffect(() => {
    const p = new URLSearchParams(location.search)
    setActiveCategory(p.get('cat') || '')
    setSearchTerm(p.get('search') || '')
  }, [location.search])

  const handleCategoryClick = useCallback((catId) => {
    const newCat = activeCategory === catId ? '' : catId
    setActiveCategory(newCat)
    const p = new URLSearchParams()
    if (newCat) p.set('cat', newCat)
    if (searchTerm) p.set('search', searchTerm)
    navigate(`/?${p.toString()}`)
  }, [activeCategory, searchTerm, navigate])

  const filteredAds = useMemo(() => {
    return ads.filter(ad => {
      const matchCat = !activeCategory || ad.category === activeCategory
      const matchSearch = !searchTerm ||
        ad.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ad.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ad.location?.toLowerCase().includes(searchTerm.toLowerCase())
      return matchCat && matchSearch
    })
  }, [ads, activeCategory, searchTerm])

  const freshAds = useMemo(() => filteredAds.slice(0, 8), [filteredAds])
  const allAds = useMemo(() => filteredAds.slice(8), [filteredAds])

  return (
    <div className="homepage">
      {/* ── Hero Banner ─────────────────────────────── */}
      <div className="homepage__hero">
        <div className="homepage__hero-inner">
          <h2 className="homepage__hero-text">
            Buy &amp; Sell Anything in India
          </h2>
          <p className="homepage__hero-sub">
            From cars to mobiles, furniture to electronics — find the best deals near you.
          </p>
        </div>
      </div>

      <div className="homepage__body container">
        {/* ── Categories Grid ─────────────────────── */}
        <section className="homepage__categories">
          <div className="homepage__cat-grid">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`homepage__cat-item ${activeCategory === cat.id ? 'homepage__cat-item--active' : ''}`}
                onClick={() => handleCategoryClick(cat.id)}
              >
                <div className="homepage__cat-img-wrap">
                  <img
                    src={cat.icon}
                    alt={cat.label}
                    className="homepage__cat-img"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                  <span
                    className="homepage__cat-emoji"
                    style={{ display: 'none' }}
                  >
                    {CATEGORY_EMOJIS[cat.id]}
                  </span>
                </div>
                <span className="homepage__cat-label">{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ── Active filter pill ─────────────────── */}
        {(activeCategory || searchTerm) && (
          <div className="homepage__filters">
            {activeCategory && (
              <span className="homepage__filter-pill">
                {CATEGORIES.find(c => c.id === activeCategory)?.label}
                <button onClick={() => handleCategoryClick(activeCategory)}>✕</button>
              </span>
            )}
            {searchTerm && (
              <span className="homepage__filter-pill">
                Search: "{searchTerm}"
                <button onClick={() => {
                  setSearchTerm('')
                  navigate(activeCategory ? `/?cat=${activeCategory}` : '/')
                }}>✕</button>
              </span>
            )}
          </div>
        )}

        {/* ── Loading ─────────────────────────────── */}
        {loading && (
          <div className="homepage__loading">
            <Spinner size={40} />
            <p>Loading ads…</p>
          </div>
        )}

        {/* ── No Results ──────────────────────────── */}
        {!loading && filteredAds.length === 0 && (
          <div className="homepage__empty">
            <span className="homepage__empty-icon">🔍</span>
            <h3>No ads found</h3>
            <p>Try changing the category or search term.</p>
            <button className="homepage__empty-btn" onClick={() => navigate('/')}>
              Clear Filters
            </button>
          </div>
        )}

        {/* ── Fresh Recommendations ───────────────── */}
        {!loading && freshAds.length > 0 && (
          <section className="homepage__section">
            <div className="homepage__section-header">
              <h2 className="homepage__section-title">Fresh recommendations</h2>
            </div>
            <div className="homepage__grid">
              {freshAds.map(ad => (
                <ProductCard key={ad.id} ad={ad} />
              ))}
            </div>
          </section>
        )}

        {/* ── All Ads ─────────────────────────────── */}
        {!loading && allAds.length > 0 && (
          <section className="homepage__section">
            <div className="homepage__section-header">
              <h2 className="homepage__section-title">All Ads</h2>
            </div>
            <div className="homepage__grid">
              {allAds.map(ad => (
                <ProductCard key={ad.id} ad={ad} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
