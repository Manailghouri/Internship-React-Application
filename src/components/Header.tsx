import { useState } from 'react'
import type { FormEvent } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'
import './Header.css'

function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  function handleSearchSubmit(event: FormEvent) {
    event.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?s=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  async function handleLogout() {
    try {
      await logout()
      navigate('/login')
    } catch (err) {
      console.error('Failed to log out:', err)
    }
  }

  return (
    <header className="header">
      <div className="header__inner">
        {/* Brand/Logo */}
        <NavLink to="/" className="header__brand-link">
          <div className="header__logo">
            <svg
              className="header__logo-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
              <line x1="7" y1="2" x2="7" y2="22" />
              <line x1="17" y1="2" x2="17" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="2" y1="7" x2="7" y2="7" />
              <line x1="2" y1="17" x2="7" y2="17" />
              <line x1="17" y1="17" x2="22" y2="17" />
              <line x1="17" y1="7" x2="22" y2="7" />
            </svg>
            <span className="header__brand">MovieFinder</span>
          </div>
        </NavLink>

        {/* Navigation links */}
        <nav className="header__nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'header__link header__link--active' : 'header__link'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/favourites"
            className={({ isActive }) =>
              isActive ? 'header__link header__link--active' : 'header__link'
            }
          >
            Favourites
          </NavLink>
        </nav>

        {/* Search Bar */}
        <form className="header__search" onSubmit={handleSearchSubmit}>
          <input
            type="search"
            className="header__search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search movies..."
            aria-label="Search movies"
          />
          <button type="submit" className="header__search-button">
            Search
          </button>
        </form>

        {/* Authentication Links */}
        <div className="header__auth">
          {user ? (
            <div className="header__user-menu">
              <div className="header__user-profile" title={user.email || 'User'}>
                <div className="header__avatar">
                  {user.email ? user.email[0].toUpperCase() : 'U'}
                </div>
                <span className="header__username">
                  {user.email ? user.email.split('@')[0] : 'User'}
                </span>
              </div>
              <button
                type="button"
                className="header__auth-btn header__auth-btn--logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="header__guest-menu">
              <NavLink to="/login" className="header__auth-link">
                Login
              </NavLink>
              <NavLink to="/register" className="header__auth-btn header__auth-btn--register">
                Register
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
