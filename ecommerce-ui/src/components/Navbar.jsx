
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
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

function LoginIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 17l5-5-5-5" />
      <path d="M15 12H3" />
      <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
    </svg>
  )
}


function LogoutIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 17l5-5-5-5" />
      <path d="M15 12H3" />
      <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
    </svg>
  )
}


export default function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const isProductActive =
    (location.pathname === '/' && location.hash === '#produk') ||
    location.pathname.startsWith('/products/')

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
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive && location.hash !== '#produk'
                ? 'gs-nav-link active'
                : 'gs-nav-link'
            }
          >
            Beranda
          </NavLink>

          <a
            href="/#produk"
            className={`gs-nav-link${isProductActive ? ' active' : ''}`}
            aria-current={isProductActive ? 'page' : undefined}
          >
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
            title="Cari produk"
          >
            <SearchIcon />
          </a>

          <NavLink
            to="/cart"
            className="gs-cart-link"
            aria-label="Keranjang belanja"
            title="Keranjang"
          >
            <CartIcon />
          </NavLink>

          {user ? (
            <button
              type="button"
              className="gs-logout-button"
              onClick={handleLogout}
              aria-label="Keluar"
              title="Keluar"
            >
              <LogoutIcon />
            </button>
          ) : (
            <Link to="/login" className="gs-login-link">
              <LoginIcon />
              <span>Masuk</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
