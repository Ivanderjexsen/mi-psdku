
// Kerangka aplikasi: navigasi, pemilih user,
// dan peta halaman (routes).

import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'

import ProductListPage from './pages/ProductListPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import OrderHistoryPage from './pages/OrderHistoryPage'
import OrderDetailPage from './pages/OrderDetailPage'

const CURRENT_YEAR = new Date().getFullYear()

export default function App() {
  // User aktif disimpan di localStorage.
  const [userId, setUserId] = useState(
    () => Number(localStorage.getItem('userId')) || 1,
  )

  // Mengubah user aktif.
  function changeUser(value) {
    setUserId(value)
    localStorage.setItem('userId', String(value))
  }

  return (
    <>
      {/* Navigasi utama */}
      <Navbar
        userId={userId}
        onUserChange={changeUser}
      />

      {/* Konten halaman */}
      <main className="container app-main">
        <Routes>
          {/* Halaman daftar produk */}
          <Route
            path="/"
            element={<ProductListPage />}
          />

          {/* Halaman detail produk */}
          <Route
            path="/products/:id"
            element={<ProductDetailPage userId={userId} />}
          />

          {/* Halaman keranjang belanja */}
          <Route
            path="/cart"
            element={<CartPage userId={userId} />}
          />

          {/* Halaman riwayat pesanan */}
          <Route
            path="/orders"
            element={<OrderHistoryPage userId={userId} />}
          />

          {/* Halaman detail pesanan */}
          <Route
            path="/orders/:id"
            element={<OrderDetailPage />}
          />

          {/* Halaman tidak ditemukan */}
          <Route
            path="*"
            element={<p>Halaman tidak ditemukan.</p>}
          />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div>
            <p className="site-footer-brand">GOODSPACE</p>
            <p className="site-footer-tagline">
              Find Your Good Things.
            </p>
          </div>

          <p className="site-footer-copyright">
            &copy; {CURRENT_YEAR} GOODSPACE
          </p>
        </div>
      </footer>
    </>
  )
}
