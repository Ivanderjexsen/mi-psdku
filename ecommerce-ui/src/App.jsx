
import { Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import RequireAuth from './components/RequireAuth'

import AuthProvider from './auth/AuthProvider'
import { useAuth } from './auth/AuthContext'

import ProductListPage from './pages/ProductListPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import OrderHistoryPage from './pages/OrderHistoryPage'
import OrderDetailPage from './pages/OrderDetailPage'
import LoginPage from './pages/LoginPage'

const CURRENT_YEAR = new Date().getFullYear()

function AppContent() {
  const { user } = useAuth()
  const userId = user?.id || 1

  return (
    <>
      <Navbar
        userId={userId}
        onUserChange={() => {}}
      />

      <main className="container app-main">
        <Routes>
          {/* Halaman publik */}
          <Route path="/" element={<ProductListPage />} />
          <Route
            path="/products/:id"
            element={<ProductDetailPage userId={userId} />}
          />
          <Route path="/login" element={<LoginPage />} />

          {/* Halaman yang wajib login */}
          <Route
            path="/cart"
            element={
              <RequireAuth>
                <CartPage userId={userId} />
              </RequireAuth>
            }
          />

          <Route
            path="/orders"
            element={
              <RequireAuth>
                <OrderHistoryPage userId={userId} />
              </RequireAuth>
            }
          />

          <Route
            path="/orders/:id"
            element={
              <RequireAuth>
                <OrderDetailPage />
              </RequireAuth>
            }
          />

          <Route
            path="*"
            element={<p>Halaman tidak ditemukan.</p>}
          />
        </Routes>
      </main>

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

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
