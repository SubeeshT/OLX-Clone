import React, { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getInitials } from '../../utils/helpers'
import './Navbar.css'

export default function Navbar({ onSearch }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const handleSearch = useCallback((e) => {
    e.preventDefault()
    if (onSearch) onSearch(searchTerm)
    else navigate(`/?search=${encodeURIComponent(searchTerm)}`)
  }, [searchTerm, onSearch, navigate])

  const handleLogout = async () => {
    await logout()
    setDropdownOpen(false)
    navigate('/')
  }

  const handleSell = () => {
    if (!user) navigate('/login')
    else navigate('/post-ad')
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <svg viewBox="0 0 64 34" width="64" height="34" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="34" rx="6" fill="#002f34"/>
            <text x="8" y="25" fontFamily="Arial Black, sans-serif" fontWeight="900"
              fontSize="22" fill="#ffce32" letterSpacing="-1">OLX</text>
          </svg>
        </Link>

        {/* Location */}
        <div className="navbar__location">
          <span className="navbar__location-icon">📍</span>
          <span className="navbar__location-text">India</span>
          <span className="navbar__location-arrow">›</span>
        </div>

        {/* Search */}
        <form className="navbar__search" onSubmit={handleSearch}>
          <input
            type="text"
            className="navbar__search-input"
            placeholder='Search "Properties"'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="navbar__search-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
        </form>

        {/* Right actions */}
        <div className="navbar__actions">
          {/* Wishlist */}
          <button className="navbar__icon-btn" onClick={() => navigate('/my-ads')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span className="navbar__icon-label">Wishlist</span>
          </button>

          {/* Chat */}
          <button className="navbar__icon-btn">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span className="navbar__icon-label">Chat</span>
          </button>

          {/* User / Login */}
          {user ? (
            <div className="navbar__user" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <div className="navbar__avatar">{getInitials(user.displayName || user.email)}</div>
              {dropdownOpen && (
                <div className="navbar__dropdown">
                  <div className="navbar__dropdown-name">{user.displayName || 'User'}</div>
                  <div className="navbar__dropdown-email">{user.email}</div>
                  <hr className="navbar__dropdown-divider"/>
                  <Link to="/my-ads" className="navbar__dropdown-item" onClick={() => setDropdownOpen(false)}>My Ads</Link>
                  <Link to="/post-ad" className="navbar__dropdown-item" onClick={() => setDropdownOpen(false)}>Post an Ad</Link>
                  <hr className="navbar__dropdown-divider"/>
                  <button className="navbar__dropdown-item navbar__dropdown-logout" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="navbar__icon-btn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
              <span className="navbar__icon-label">Login</span>
            </Link>
          )}

          {/* Sell Button */}
          <button className="navbar__sell-btn" onClick={handleSell}>
            <span className="navbar__sell-plus">+</span>
            <span>SELL</span>
          </button>

          {/* Notification bell */}
          <button className="navbar__bell-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Category strip */}
      <div className="navbar__cats">
        <div className="navbar__cats-inner">
          <button className="navbar__all-cats">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="0">
              <rect x="3" y="5" width="18" height="2"/><rect x="3" y="11" width="18" height="2"/>
              <rect x="3" y="17" width="18" height="2"/>
            </svg>
            ALL CATEGORIES
          </button>
          <Link to="/?cat=cars" className="navbar__cat-link">Cars</Link>
          <Link to="/?cat=bikes" className="navbar__cat-link">Motorcycles</Link>
          <Link to="/?cat=mobiles" className="navbar__cat-link">Mobile Phones</Link>
          <Link to="/?cat=properties" className="navbar__cat-link">For Sale: Houses &amp; Apartments</Link>
          <Link to="/?cat=properties" className="navbar__cat-link">For Rent: Houses &amp; Apartments</Link>
          <Link to="/?cat=furniture" className="navbar__cat-link">Beds-Wardrobes</Link>
          <Link to="/?cat=electronics" className="navbar__cat-link">TVs, Video - Audio</Link>
          <span className="navbar__cat-date">14 May, 2026</span>
        </div>
      </div>
    </header>
  )
}
