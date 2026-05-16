import React, { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAds } from '../context/AdsContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../utils/helpers'
import { CATEGORY_LABELS, CATEGORY_EMOJIS } from '../data/categories'
import Spinner from '../components/common/Spinner'
import './MyAdsPage.css'

export default function MyAdsPage() {
  const { myAds, fetchMyAds, deleteAd, updateAd, loading } = useAds()
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()

  const [deletingId, setDeletingId]         = useState(null)
  const [editingId, setEditingId]           = useState(null)
  const [editForm, setEditForm]             = useState({})
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [successMsg, setSuccessMsg]         = useState('')

  
  useEffect(() => {
    if (!authLoading && user) {
      fetchMyAds(user.uid)
    }
  }, [user, authLoading, fetchMyAds])


  const handleDeleteConfirm = useCallback(async () => {
    if (!confirmDeleteId) return
    setDeletingId(confirmDeleteId)
    setConfirmDeleteId(null)
    await deleteAd(confirmDeleteId)
    setDeletingId(null)
    setSuccessMsg('Ad deleted successfully.')
    setTimeout(() => setSuccessMsg(''), 3000)
  }, [confirmDeleteId, deleteAd])

  const handleEditStart = useCallback((ad) => {
    setEditingId(ad.id)
    setEditForm({
      title:       ad.title       || '',
      price:       ad.price       || '',
      description: ad.description || '',
      location:    ad.location    || '',
    })
  }, [])

  const handleEditSave = useCallback(async () => {
    if (!editingId) return
    await updateAd(editingId, {
      title:       editForm.title,
      price:       Number(editForm.price),
      description: editForm.description,
      location:    editForm.location,
    })
    setEditingId(null)
    setSuccessMsg('Ad updated successfully.')
    setTimeout(() => setSuccessMsg(''), 3000)
  }, [editingId, editForm, updateAd])

  const handleEditChange = (field) => (e) => {
    setEditForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  if (authLoading || (loading && myAds.length === 0)) return <Spinner fullPage />

  return (
    <div className="myads-page container">
      {/* ── Header ──────────────────────────────────── */}
      <div className="myads-header">
        <div>
          <h1 className="myads-title">My Ads</h1>
          <p className="myads-sub">
            {myAds.length === 0
              ? 'You have no active ads.'
              : `${myAds.length} active ad${myAds.length > 1 ? 's' : ''}`}
          </p>
        </div>
        <button className="myads-post-btn" onClick={() => navigate('/post-ad')}>
          + Post a New Ad
        </button>
      </div>

      {/* ── Success Toast ────────────────────────────── */}
      {successMsg && (
        <div className="myads-toast">✅ {successMsg}</div>
      )}

      {/* ── Empty State ──────────────────────────────── */}
      {myAds.length === 0 && !loading && (
        <div className="myads-empty">
          <span className="myads-empty-icon">📋</span>
          <h2>No ads yet</h2>
          <p>Start selling by posting your first ad for free!</p>
          <button className="myads-empty-btn" onClick={() => navigate('/post-ad')}>
            Post Your First Ad
          </button>
        </div>
      )}

      {/* ── Ads List ─────────────────────────────────── */}
      {myAds.length > 0 && (
        <div className="myads-list">
          {myAds.map(ad => (
            <div key={ad.id} className="myads-card">

              {/* Image */}
              <div className="myads-card-img-wrap" onClick={() => navigate(`/product/${ad.id}`)}>
                {ad.imageUrl ? (
                  <img src={ad.imageUrl} alt={ad.title} className="myads-card-img" />
                ) : (
                  <div className="myads-card-img-placeholder">
                    {CATEGORY_EMOJIS[ad.category] || '📦'}
                  </div>
                )}
              </div>

              {/* Info — edit mode or view mode */}
              <div className="myads-card-info">
                {editingId === ad.id ? (

                  /* ── Edit Mode ──────────────────────── */
                  <div className="myads-edit-form">
                    <div className="myads-edit-field">
                      <label>Title</label>
                      <input
                        type="text"
                        className="myads-edit-input"
                        value={editForm.title}
                        onChange={handleEditChange('title')}
                      />
                    </div>
                    <div className="myads-edit-field">
                      <label>Price (₹)</label>
                      <input
                        type="number"
                        className="myads-edit-input"
                        value={editForm.price}
                        onChange={handleEditChange('price')}
                        min="1"
                      />
                    </div>
                    <div className="myads-edit-field">
                      <label>Description</label>
                      <textarea
                        className="myads-edit-textarea"
                        value={editForm.description}
                        onChange={handleEditChange('description')}
                        rows={3}
                      />
                    </div>
                    <div className="myads-edit-field">
                      <label>Location</label>
                      <input
                        type="text"
                        className="myads-edit-input"
                        value={editForm.location}
                        onChange={handleEditChange('location')}
                      />
                    </div>
                    <div className="myads-edit-actions">
                      <button className="myads-btn myads-btn--save" onClick={handleEditSave}>
                        Save Changes
                      </button>
                      <button className="myads-btn myads-btn--cancel" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                    </div>
                  </div>

                ) : (

                  /* ── View Mode ──────────────────────── */
                  <>
                    <div className="myads-card-main">
                      <div className="myads-card-category">
                        {CATEGORY_LABELS[ad.category] || ad.category}
                      </div>
                      <h3 className="myads-card-title" onClick={() => navigate(`/product/${ad.id}`)}>
                        {ad.title}
                      </h3>
                      <div className="myads-card-price">{formatPrice(ad.price)}</div>
                      <div className="myads-card-meta">
                        <span>📍 {ad.location || 'India'}</span>
                        <span>🗓 {ad.createdAt}</span>
                      </div>
                      {ad.description && (
                        <p className="myads-card-desc">
                          {ad.description.length > 100
                            ? ad.description.slice(0, 100) + '…'
                            : ad.description}
                        </p>
                      )}
                    </div>
                    <div className="myads-card-actions">
                      <button className="myads-btn myads-btn--view" onClick={() => navigate(`/product/${ad.id}`)}>
                        View
                      </button>
                      <button className="myads-btn myads-btn--edit" onClick={() => handleEditStart(ad)}>
                        ✏️ Edit
                      </button>
                      <button
                        className="myads-btn myads-btn--delete"
                        onClick={() => setConfirmDeleteId(ad.id)}
                        disabled={deletingId === ad.id}
                      >
                        {deletingId === ad.id ? '…' : '🗑 Delete'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Delete Confirm Modal ─────────────────────── */}
      {confirmDeleteId && (
        <div className="myads-modal-overlay" onClick={() => setConfirmDeleteId(null)}>
          <div className="myads-modal" onClick={e => e.stopPropagation()}>
            <h3 className="myads-modal-title">Delete Ad</h3>
            <p className="myads-modal-text">
              Are you sure you want to delete this ad? This action cannot be undone.
            </p>
            <div className="myads-modal-actions">
              <button className="myads-btn myads-btn--delete" onClick={handleDeleteConfirm}>
                Yes, Delete
              </button>
              <button className="myads-btn myads-btn--cancel" onClick={() => setConfirmDeleteId(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}






