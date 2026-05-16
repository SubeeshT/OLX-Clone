import React from 'react'
import './Spinner.css'

export default function Spinner({ fullPage = false, size = 40 }) {
  if (fullPage) {
    return (
      <div className="spinner-overlay">
        <div className="spinner-ring" style={{ width: size, height: size }} />
      </div>
    )
  }
  return <div className="spinner-ring" style={{ width: size, height: size }} />
}




