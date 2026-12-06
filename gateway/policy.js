
import express from 'express'
import { rejectUnauthenticated } from './auth.js'

const READ = ['GET']
const WRITE = ['POST', 'PUT', 'PATCH', 'DELETE']

const ALL = [...READ, ...WRITE]

// Aturan akses. Dibaca dari atas ke bawah.
const rules = [
    // Katalog dan review bisa dibaca siapa saja.
    { methods: READ, path: /^\/products(\/\d+)?$/, access: 'public' },
    { methods: READ, path: /^\/catalog$/, access: 'public' },
    { methods: READ, path: /^\/reviews\/product\/\d+$/, access: 'public' },

    // Mengubah produk hanya untuk admin.
    { methods: WRITE, path: /^\/products(\/\d+)?$/, access: 'admin' },

    // Membuat review cukup dengan login.
    // Identitas pengguna diambil dari header Gateway.
    { methods: ['POST'], path: /^\/reviews$/, access: 'login' },

    // Keranjang dan pesanan.
    { methods: ['POST'], path: /^\/carts$/, access: 'login', ownerInBody: 'user_id' },
    { methods: ALL, path: /^\/carts\/(\d+)$/, access: 'login', ownerInPath: 1 },
    { methods: ['POST'], path: /^\/orders$/, access: 'login', ownerInBody: 'user_id' },
    { methods: READ, path: /^\/orders\/user\/(\d+)$/, access: 'login', ownerInPath: 1 },

    // Pemeriksaan kepemilikan dilakukan oleh service.
    { methods: ALL, path: /^\/carts\/items\/\d+$/, access: 'login' },
    { methods: ALL, path: /^\/orders\/\d+(\/pay)?$/, access: 'login' },
]

const parseJson = express.json({ limit: '100kb' })

const readBody = (req, res) => {
    if (req.body !== undefined) {
        return Promise.resolve()
    }

    return new Promise((resolve, reject) => {
        parseJson(req, res, (error) => {
            if (error) {
                reject(error)
            } else {
                resolve()
            }
        })
    })
}

export async function authorize(req, res, next) {
    let match = null

    const rule = rules.find((candidate) => {
        if (!candidate.methods.includes(req.method)) return false

        match = candidate.path.exec(req.path)
        return match !== null
    })

    if (!rule) {
        return res.status(404).json({ message: 'Rute tidak ditemukan' })
    }

    if (rule.access === 'public') return next()

    if (!req.user) return rejectUnauthenticated(req, res)

    if (rule.access === 'admin' && req.user.role !== 'admin') {
        return res.status(403).json({
            message: 'Hanya admin yang boleh melakukan ini'
        })
    }

    if (req.user.role !== 'admin' && (rule.ownerInPath || rule.ownerInBody)) {
        let ownerId

        if (rule.ownerInPath) {
            ownerId = Number(match[rule.ownerInPath])
        } else {
            try {
                await readBody(req, res)
            } catch (error) {
                const tooLarge = error.status === 413

                return res.status(tooLarge ? 413 : 400).json({
                    message: tooLarge
                        ? 'Body request terlalu besar'
                        : 'Body request harus berupa JSON yang valid',
                })
            }

            const value = req.body?.[rule.ownerInBody]

            if (value === undefined) {
                return res.status(400).json({
                    message: `${rule.ownerInBody} wajib diisi`
                })
            }

            ownerId = Number(value)
        }

        if (ownerId !== req.user.id) {
            return res.status(403).json({
                message: 'Kamu tidak boleh mengakses data milik user lain'
            })
        }
    }

    next()
}
