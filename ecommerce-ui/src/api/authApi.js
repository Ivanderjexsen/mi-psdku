
import { request } from './http'

const BASE_URL = import.meta.env.VITE_PRODUCT_URL

// Login tanpa mengirim token lama.
export const login = (username, password) =>
  request(BASE_URL, '/auth/login', {
    method: 'POST',
    body: { username, password },
    auth: false,
  })

// Mengambil profil berdasarkan token yang tersimpan.
export const getProfile = () =>
  request(BASE_URL, '/auth/me')
