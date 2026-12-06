import { Link } from 'react-router-dom'
import { formatRupiah } from '../utils/format'
import StarRating from './StarRating'

export default function ProductCard({ product }) {
  const { id, name, price, stock, rating, image } = product

  const imageSrc = image
    ? image.startsWith('data:')
      ? image
      : `data:${image.startsWith('iVBOR') ? 'image/png' : 'image/jpeg'};base64,${image}`
    : null

  return (
    <article className="gs-product-card">
      <Link
        to={`/products/${id}`}
        className="gs-product-image-link"
        aria-label={`Lihat ${name}`}
      >
        <div className="gs-product-image">
          {imageSrc ? (
            <img src={imageSrc} alt={name} loading="lazy" />
          ) : (
            <div className="gs-product-no-image">
              <span>GOODSPACE</span>
              <small>Image unavailable</small>
            </div>
          )}

          <span className="gs-product-view">Lihat detail ↗</span>
        </div>
      </Link>

      <div className="gs-product-info">
        <div className="gs-product-name-row">
          <h3>
            <Link to={`/products/${id}`}>{name}</Link>
          </h3>
          <span className="gs-product-stock">
            {Number(stock) > 0 ? 'Tersedia' : 'Habis'}
          </span>
        </div>

        <p className="gs-product-price">
          {formatRupiah(price)}
        </p>

        <div className="gs-product-rating">
          {rating ? (
            <StarRating
              average={rating.average_rating}
              total={rating.total_reviews}
            />
          ) : (
            <span>Belum ada ulasan</span>
          )}
        </div>
      </div>
    </article>
  )
}