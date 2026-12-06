
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { describeError } from '../utils/format'

export default function LoginPage() {
  const { login, notice } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const redirectTo = location.state?.from || '/'

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(username, password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(describeError(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <Link to="/" className="login-brand">
          GOODSPACE
        </Link>

        <p className="login-eyebrow">WELCOME BACK</p>
        <h1>Masuk ke akunmu</h1>
        <p className="login-description">
          Masuk untuk melanjutkan pengalaman belanja di GOODSPACE.
        </p>

        {notice && (
          <div className="login-notice">
            {notice}
          </div>
        )}

        {error && (
          <div className="login-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Masukkan username"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Masukkan password"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        <p className="login-back">
          Kembali ke <Link to="/">Beranda</Link>
        </p>

        <div className="login-demo">
          <p>Akun demo untuk pengujian</p>
          <p>Username: <strong>budi</strong></p>
          <p>Password: <strong>rahasia123</strong></p>
        </div>
      </div>
    </section>
  )
}
