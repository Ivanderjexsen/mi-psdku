
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getProductsWithRating } from '../api/aggregate'
import AsyncView from '../components/AsyncView'
import ProductCard from '../components/ProductCard'
import { useAsync } from '../hooks/useAsync'

function getImageSrc(image) {
  if (!image) return null

  if (image.startsWith('data:')) {
    return image
  }

  const mimeType = image.startsWith('iVBOR')
    ? 'image/png'
    : 'image/jpeg'

  return `data:${mimeType};base64,${image}`
}

export default function ProductListPage() {
  const { loading, data, error, reload } =
    useAsync(getProductsWithRating)

  const [searchTerm, setSearchTerm] = useState('')

  const normalizedSearch = searchTerm.trim().toLowerCase()

  const filteredProducts = (data ?? []).filter((product) =>
    String(product.name ?? '').toLowerCase().includes(normalizedSearch),
  )

  const featuredProduct = data?.[0]
  const featuredImage = getImageSrc(featuredProduct?.image)

  return (
    <div className="gs-storefront">
      <section className="gs-hero">
        <div className="gs-hero-copy">
          <span className="gs-eyebrow">
            GOODSPACE — EVERYDAY ESSENTIALS
          </span>

          <h1>
            Good Things.
            <br />
            Better Living.
          </h1>

          <p>
            Temukan produk pilihan untuk menemani aktivitas
            dan membuat keseharian terasa lebih baik.
          </p>

          <a href="#produk" className="gs-primary-button">
            Jelajahi Produk <span>↗</span>
          </a>

          <div className="gs-hero-note">
            <span className="gs-note-line" />
            Pilihan sederhana untuk hidup yang lebih baik.
          </div>
        </div>

        <div className="gs-hero-visual">
          <div className="gs-visual-glow" />

          {featuredImage ? (
            <img
              src={featuredImage}
              alt={featuredProduct?.name ?? 'Produk pilihan GOODSPACE'}
              className="gs-hero-product-image"
            />
          ) : (
            <div className="gs-visual-placeholder">
              <span>GOOD</span>
              <strong>SPACE.</strong>
            </div>
          )}

          <div className="gs-visual-caption">
            <span>GOODSPACE COLLECTION</span>
            <span>01 / EVERYDAY</span>
          </div>
        </div>
      </section>

      <section className="gs-benefits" aria-label="Keunggulan toko">
        <div>
          <span className="gs-benefit-number">01</span>
          <span>Pilihan produk berkualitas</span>
        </div>

        <div>
          <span className="gs-benefit-number">02</span>
          <span>Belanja praktis dan mudah</span>
        </div>

        <div>
          <span className="gs-benefit-number">03</span>
          <span>Untuk kebutuhan sehari-hari</span>
        </div>
      </section>

      <section className="gs-products-section" id="produk">
        <div className="gs-section-heading">
          <div>
            <span className="gs-eyebrow">OUR COLLECTION</span>
            <h2>Temukan pilihanmu.</h2>
            <p>
              Produk pilihan untuk berbagai kebutuhan.
            </p>
          </div>

          <label className="gs-search" id="cari-produk">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Cari produk..."
              aria-label="Cari produk berdasarkan nama"
            />

            {searchTerm.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Hapus pencarian"
                className="gs-search-clear"
              >
                ×
              </button>
            )}
          </label>
        </div>

        <AsyncView
          loading={loading}
          error={error}
          onRetry={reload}
        >
          {data && (
            <>
              <div className="gs-products-meta">
                <span>
                  {normalizedSearch
                    ? `${filteredProducts.length} produk ditemukan`
                    : 'Semua produk'}
                </span>

                <span>
                  {filteredProducts.length} ITEMS
                </span>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="gs-product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="gs-empty-state">
                  <span>—</span>
                  <h3>Produk tidak ditemukan</h3>
                  <p>
                    Coba gunakan kata kunci pencarian yang berbeda.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                  >
                    Tampilkan semua produk
                  </button>
                </div>
              )}
            </>
          )}
        </AsyncView>
      </section>

      <section className="gs-bottom-banner">
        <div>
          <span className="gs-eyebrow">MAKE EVERYDAY BETTER</span>
          <h2>Find your good things.</h2>
        </div>

        <Link to="/" className="gs-banner-link">
          Kembali ke atas ↑
        </Link>
      </section>

      <footer className="gs-footer">
        <Link to="/" className="gs-brand">
          GOODSPACE<span>.</span>
        </Link>

        <p>Good things for better everyday living.</p>

        <span>© {new Date().getFullYear()} GOODSPACE</span>
      </footer>
    </div>
  )
}
