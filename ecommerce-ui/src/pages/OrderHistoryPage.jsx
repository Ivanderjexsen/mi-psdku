
import { Link } from 'react-router-dom'
import { getOrderHistory } from '../api/orderApi'
import AsyncView from '../components/AsyncView'
import { useAsync } from '../hooks/useAsync'
import { describeError, formatRupiah } from '../utils/format'

function formatDate(date) {
  if (!date) return '-'

  return new Date(date).toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export default function OrderHistoryPage({ userId }) {
  const { loading, data, error, reload } = useAsync(
    () => getOrderHistory(userId),
    [userId],
  )

  return (
    <section className="order-page">
      <div className="order-page-heading">
        <div>
          <h1>Riwayat Pesanan</h1>
          <p className="muted">Daftar pesanan yang pernah kamu buat.</p>
        </div>
      </div>

      <AsyncView loading={loading} error={error} onRetry={reload}>
        {data && (
          <>
            {!data.length ? (
              <div className="order-empty">
                <p>Belum ada pesanan.</p>
                <Link to="/">Mulai Belanja</Link>
              </div>
            ) : (
              <div className="order-list">
                {data.map((order) => (
                  <article className="order-card" key={order.id}>
                    <div className="order-card-header">
                      <div>
                        <strong>Pesanan #{order.id}</strong>
                        <p className="muted">
                          {formatDate(order.created_at)}
                        </p>
                      </div>

                      <span
                        className={`order-status ${String(order.status).toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="order-card-footer">
                      <div>
                        <span className="muted">Total Pesanan</span>
                        <strong>{formatRupiah(order.total_amount)}</strong>
                      </div>

                      <Link
                        to={`/orders/${order.id}`}
                        className="order-detail-link"
                      >
                        Lihat Detail
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </AsyncView>
    </section>
  )
}
