import { Link, NavLink } from 'react-router-dom'

const USERS = [1, 2, 3, 4, 5]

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

export default function Navbar({ userId, onUserChange }) {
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

          <label className="gs-user-select">
            <span>User</span>
            <select
              value={userId}
              onChange={(event) => onUserChange(Number(event.target.value))}
              aria-label="Pilih pengguna"
            >
              {USERS.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </label>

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