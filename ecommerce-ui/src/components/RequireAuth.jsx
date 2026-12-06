
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function RequireAuth({ children }) {
  const { user, ready } = useAuth()
  const location = useLocation()

  // Tunggu proses pemeriksaan token selesai.
  if (!ready) {
    return (
      <div className="auth-loading">
        Memeriksa sesi login...
      </div>
    )
  }

  // Jika belum login, arahkan ke halaman login.
  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    )
  }

  return children
}
