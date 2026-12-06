
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 4 4" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  )
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <header className="gs-navbar">
      <div className="gs-navbar-inner">
        <Link to="/" className="gs-brand">
          GOODSPACE<span>.</span>
        </Link>

        <nav className="gs-nav-links" aria-label="Navigasi utama">
          <NavLink to="/" end className="gs-nav-link">
            Beranda
          </NavLink>

          <a href="/#produk" className="gs-nav-link">
            Produk
          </a>

          <NavLink to="/orders" className="gs-nav-link">
            Pesanan
          </NavLink>
        </nav>

        <div className="gs-navbar-actions">
          <a
            href="/#cari-produk"
            className="gs-icon-link"
            aria-label="Cari produk"
          >
            <SearchIcon />
          </a>

          {user ? (
            <div className="gs-auth-user">
              <span className="gs-auth-name">
                {user.name}
                {user.role === 'admin' && (
                  <span className="gs-auth-role">Admin</span>
                )}
              </span>

              <button
                type="button"
                className="gs-logout-button"
                onClick={handleLogout}
              >
                Keluar
              </button>
            </div>
          ) : (
            <Link to="/login" className="gs-login-link">
              Masuk
            </Link>
          )}

          <NavLink
            to="/cart"
            className="gs-cart-link"
            aria-label="Keranjang belanja"
          >
            <CartIcon />
          </NavLink>
        </div>
      </div>
    </header>
  )
}
