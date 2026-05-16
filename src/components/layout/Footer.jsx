import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__col">
          <h4 className="footer__heading">POPULAR LOCATIONS</h4>
          <ul>
            <li><Link to="/?loc=kolkata" className="footer__link">Kolkata</Link></li>
            <li><Link to="/?loc=mumbai" className="footer__link">Mumbai</Link></li>
            <li><Link to="/?loc=chennai" className="footer__link">Chennai</Link></li>
            <li><Link to="/?loc=pune" className="footer__link">Pune</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">TRENDING LOCATIONS</h4>
          <ul>
            <li><Link to="/?loc=bhubaneshwar" className="footer__link">Bhubaneshwar</Link></li>
            <li><Link to="/?loc=hyderabad" className="footer__link">Hyderabad</Link></li>
            <li><Link to="/?loc=chandigarh" className="footer__link">Chandigarh</Link></li>
            <li><Link to="/?loc=nashik" className="footer__link">Nashik</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">ABOUT US</h4>
          <ul>
            <li><a href="#" className="footer__link">About OLX India</a></li>
            <li><a href="#" className="footer__link">Tech@OLX</a></li>
            <li><a href="#" className="footer__link">Careers</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">OLX</h4>
          <ul>
            <li><a href="#" className="footer__link">Blog</a></li>
            <li><a href="#" className="footer__link">Help</a></li>
            <li><a href="#" className="footer__link">Sitemap</a></li>
            <li><a href="#" className="footer__link">Legal &amp; Privacy information</a></li>
            <li><a href="#" className="footer__link">Vulnerability Disclosure Program</a></li>
          </ul>
        </div>

        <div className="footer__col footer__col--social">
          <h4 className="footer__heading">FOLLOW US</h4>
          <div className="footer__social">
            <a href="#" className="footer__social-icon footer__social-icon--fb" aria-label="Facebook">f</a>
            <a href="#" className="footer__social-icon footer__social-icon--ig" aria-label="Instagram">📷</a>
            <a href="#" className="footer__social-icon footer__social-icon--yt" aria-label="YouTube">▶</a>
            <a href="#" className="footer__social-icon footer__social-icon--x" aria-label="X">✕</a>
            <a href="#" className="footer__social-icon footer__social-icon--wa" aria-label="WhatsApp">💬</a>
            <a href="#" className="footer__social-icon footer__social-icon--li" aria-label="LinkedIn">in</a>
          </div>
          <div className="footer__apps">
            <a href="#" className="footer__app-btn">
              <span>▶</span>
              <div>
                <span className="footer__app-sub">GET IT ON</span>
                <span className="footer__app-name">Google Play</span>
              </div>
            </a>
            <a href="#" className="footer__app-btn">
              <span>🍎</span>
              <div>
                <span className="footer__app-sub">Download on the</span>
                <span className="footer__app-name">App Store</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom brand bar */}
      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <div className="footer__brand-group">
            <span className="footer__brand-label">CarTradeTech GROUP</span>
            <span className="footer__brand-sep">|</span>
            <a href="#" className="footer__brand-item footer__brand-olx">OLX</a>
            <a href="#" className="footer__brand-item">carwale</a>
            <a href="#" className="footer__brand-item">bikewale</a>
            <a href="#" className="footer__brand-item">CarTrade</a>
            <a href="#" className="footer__brand-item">MOBILITY OUTLOOK</a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer__copyright">
        <div className="footer__copyright-inner">
          <a href="#" className="footer__link-sm">Help</a>
          <span> - </span>
          <a href="#" className="footer__link-sm">Sitemap</a>
          <span className="footer__copy-text">All rights reserved © 2006-2026 OLX</span>
        </div>
      </div>
    </footer>
  )
}
