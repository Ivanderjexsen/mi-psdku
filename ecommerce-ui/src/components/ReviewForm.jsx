
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { createReview } from '../api/reviewApi'
import { describeError } from '../utils/format'

export default function ReviewForm({ productId, onCreated }) {
  const { user } = useAuth()

  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) return

    setSubmitting(true)
    setError(null)

    try {
      await createReview({
        productId,
        rating,
        comment,
      })

      setComment('')
      setRating(5)
      setHoverRating(0)

      onCreated?.()
    } catch (err) {
      setError(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="form gs-review-form" onSubmit={handleSubmit}>
      <h3>Tulis Ulasan sebagai {user?.name || 'Pengguna'}</h3>

      <div className="gs-rating-field">
        <span className="gs-rating-label">Rating</span>

        <div
          className="gs-rating-stars"
          onMouseLeave={() => setHoverRating(0)}
          role="group"
          aria-label="Pilih rating dari satu sampai lima bintang"
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= (hoverRating || rating)

            return (
              <button
                key={star}
                type="button"
                className={`gs-rating-star ${active ? 'active' : ''}`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                disabled={submitting}
                aria-label={`${star} bintang`}
                aria-pressed={rating === star}
              >
                ★
              </button>
            )
          })}
        </div>

        <span className="gs-rating-hint">
          {rating} dari 5 bintang
        </span>
      </div>

      <label>
        Komentar
        <textarea
          rows="3"
          maxLength="1000"
          placeholder="Bagaimana pengalaman Anda dengan produk ini?"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={submitting}
          required
        />
      </label>

      {error && (
        <p className="alert alert-error">
          {describeError(error)}
        </p>
      )}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Mengirim...' : 'Kirim Ulasan'}
      </button>
    </form>
  )
}
