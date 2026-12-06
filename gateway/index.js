
import express from 'express'
import cors from 'cors'
import {
  createProxyMiddleware,
  fixRequestBody,
} from 'http-proxy-middleware'

import {
  authenticate,
  login,
  rejectUnauthenticated,
} from './auth.js'

import { authorize } from './policy.js'
import rateLimit from 'express-rate-limit'

const PORT = process.env.PORT ?? 8080

// URL masing-masing microservice
const PRODUCT_URL = process.env.PRODUCT_URL ?? 'http://localhost:3000'
const CART_URL = process.env.CART_URL ?? 'http://localhost:3001'
const REVIEW_URL = process.env.REVIEW_URL ?? 'http://localhost:3002'
const ORDER_URL = process.env.ORDER_URL ?? 'http://localhost:3003'

const app = express()

// Middleware utama
app.use(cors())
app.use(express.json())

// ========================================
// AUTENTIKASI
// ========================================

const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message: 'Terlalu banyak percobaan login, silakan coba lagi dalam satu menit',
  },
})

// Login dijawab oleh Gateway sendiri
app.post('/auth/login', loginLimiter, login)

// Endpoint profil pengguna
app.get('/auth/me', authenticate, (req, res) => {
  if (!req.user) {
    return rejectUnauthenticated(req, res)
  }

  res.json({
    message: 'Berhasil mengambil profil',
    data: req.user,
  })
})

// Semua request lainnya harus melewati autentikasi
// dan pemeriksaan aturan akses.
app.use(authenticate)
app.use(authorize)

// ========================================
// AGGREGATION: PRODUK BESERTA RATING
// ========================================

app.get('/catalog', async (req, res) => {
  try {
    const productResponse = await fetch(`${PRODUCT_URL}/products`)

    if (!productResponse.ok) {
      return res.status(502).json({
        message: 'Product service mengembalikan error',
      })
    }

    const { data: products } = await productResponse.json()

    const catalog = await Promise.all(
      products.map(async (product) => {
        try {
          const reviewResponse = await fetch(
            `${REVIEW_URL}/reviews/product/${product.id}`,
          )

          if (!reviewResponse.ok) {
            throw new Error('Review service error')
          }

          const { data } = await reviewResponse.json()

          return {
            ...product,
            rating: data.summary,
          }
        } catch {
          return {
            ...product,
            rating: null,
          }
        }
      }),
    )

    res.json({
      message: 'Berhasil mengambil katalog',
      data: catalog,
    })
  } catch (error) {
    console.error('Catalog error:', error.message)

    res.status(503).json({
      message: 'Product service tidak dapat dihubungi',
    })
  }
})

// ========================================
// MENERUSKAN IDENTITAS KE MICROSERVICE
// ========================================

function forwardIdentity(proxyReq, req) {
  // Hapus header identitas dari request awal
  proxyReq.removeHeader('authorization')
  proxyReq.removeHeader('x-user-id')
  proxyReq.removeHeader('x-user-role')
  proxyReq.removeHeader('x-user-name')

  // Teruskan identitas hasil verifikasi JWT
  if (req.user) {
    proxyReq.setHeader('X-User-Id', String(req.user.id))
    proxyReq.setHeader('X-User-Role', String(req.user.role))
    proxyReq.setHeader('X-User-Name', String(req.user.name))
  }

  // Kirim ulang body JSON yang sudah dibaca Gateway
  fixRequestBody(proxyReq, req)
}

// ========================================
// PROXY ROUTING KE MICROSERVICES
// ========================================

const routes = {
  '/products': PRODUCT_URL,
  '/carts': CART_URL,
  '/reviews': REVIEW_URL,
  '/orders': ORDER_URL,
}

for (const [path, target] of Object.entries(routes)) {
  app.use(
    createProxyMiddleware({
      target,
      changeOrigin: true,
      pathFilter: path,
      on: {
        proxyReq: forwardIdentity,
      },
    }),
  )
}

// ========================================
// MENANGANI ERROR
// ========================================

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      message: 'Body request harus berupa JSON yang valid',
    })
  }

  console.error('Gateway error:', error)

  res.status(500).json({
    message: 'Terjadi kesalahan di gateway',
  })
})

// ========================================
// MENJALANKAN API GATEWAY
// ========================================

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Gateway gagal berjalan: ${error.message}`)
    process.exit(1)
  }

  console.log(`Gateway di http://localhost:${PORT}`)
})
