
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { describeError } from '../utils/format'

function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
      <path d="m3 3 18 18" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export default function LoginPage() {
  const { login, notice } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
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
    <main className="login-page">
      <div className="login-layout">
        {/* Bagian kiri */}
        <section className="login-welcome">
          <Link to="/" className="login-brand">
            GOODSPACE<span>.</span>
          </Link>

          <div className="login-welcome-content">
            <p className="login-eyebrow">YOUR SPACE, YOUR STYLE</p>

            <h1>
              Selamat Datang
              <br />
              <span>Kembali.</span>
            </h1>

            <p className="login-welcome-description">
              Senang melihatmu kembali. Masuk ke akunmu dan
              temukan berbagai pilihan produk yang sesuai dengan
              kebutuhan dan gayamu.
            </p>

            <div className="login-welcome-line" />
            <p className="login-welcome-caption">
              Temukan hal baik, mulai dari GOODSPACE.
            </p>
          </div>

          <p className="login-copyright">
            © 2026 GOODSPACE. All rights reserved.
          </p>
        </section>

        {/* Bagian kanan */}
        <section className="login-form-section">
          <div className="login-card">
            <div className="login-form-heading">
              <p className="login-form-eyebrow">ACCOUNT LOGIN</p>
              <h2>Masuk ke akunmu</h2>
              <p>
                Silakan masukkan username dan password untuk
                melanjutkan.
              </p>
            </div>

            {notice && (
              <div className="login-notice" role="status">
                {notice}
              </div>
            )}

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Masukkan username"
                  autoComplete="username"
                  required
                />
              </div>

              <div className="login-field">
                <label htmlFor="password">Password</label>

                <div className="login-password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Masukkan password"
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={
                      showPassword ? 'Sembunyikan password' : 'Tampilkan password'
                    }
                    aria-pressed={showPassword}
                  >
                    <EyeIcon visible={showPassword} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="login-submit-button"
                disabled={loading}
              >
                {loading ? 'Memproses...' : 'Masuk ke Akun'}
              </button>
            </form>

            <p className="login-back">
              Kembali ke <Link to="/">Beranda</Link>
            </p>

            <div className="login-demo">
              <p className="login-demo-title">Akun demo untuk pengujian</p>
              <div>
                <span>Username</span>
                <strong>budi</strong>
              </div>
              <div>
                <span>Password</span>
                <strong>rahasia123</strong>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
