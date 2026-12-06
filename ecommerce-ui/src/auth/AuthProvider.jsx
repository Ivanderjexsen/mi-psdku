
import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { tokenStore } from './tokenStore'
import { login as loginApi, getProfile } from '../api/authApi'
import { setUnauthorizedHandler } from '../api/http'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    setUnauthorizedHandler(() => {
      tokenStore.clear()
      setUser(null)
      setNotice('Sesi login telah berakhir. Silakan login kembali.')
    })

    async function restoreSession() {
      const token = tokenStore.get()

      if (!token) {
        setReady(true)
        return
      }

      try {
        const response = await getProfile()

        // Gateway mengembalikan profil langsung di response.data.
        setUser(response.data)
      } catch (error) {
        if (error.status === 401) {
          tokenStore.clear()
          setUser(null)
          setNotice('Sesi login telah berakhir. Silakan login kembali.')
        }
      } finally {
        setReady(true)
      }
    }

    restoreSession()

    return () => {
      setUnauthorizedHandler(null)
    }
  }, [])

  async function login(username, password) {
    const response = await loginApi(username, password)

    tokenStore.set(response.data.token)
    setUser(response.data.user)
    setNotice('')

    return response.data
  }

  function logout() {
    tokenStore.clear()
    setUser(null)
    setNotice('')
  }

  const value = {
    user,
    ready,
    notice,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
