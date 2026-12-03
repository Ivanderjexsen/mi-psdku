
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  getOrderDetail,
  payOrder,
} from '../api/orderApi'
import AsyncView from '../components/AsyncView'
import { useAsync } from '../hooks/useAsync'
import { describeError, formatRupiah } from '../utils/format'

function formatDate(date) {
  if (!date) return '-'

  return new Date(date).toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'short',
  })
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const [payLoading, setPayLoading] = useState(false)

  const { loading, data, error, reload } = useAsync(
    () => getOrderDetail(id),
    [id],
  )

  async function handlePayment() {
    const confirmed = window.confirm(
      'Apakah kamu yakin ingin membayar pesanan ini?',
    )

    if (!confirmed) return

    try {
      setPayLoading(true)

      await payOrder(id)

      window.alert('Pembayaran berhasil diproses.')
      reload()
    } catch (err) {
      window.alert(describeError(err))
    } finally {
      setPayLoading(false)
    }
  }

  return (
    <section className="order-page">
      <div className="order-page-heading">
        <div>
          <h1>Detail Pesanan</h1>
          <p className="muted">Informasi lengkap pesanan kamu.</p>
        </div>

        <Link to="/orders" className="order-detail-link">
          Kembali
        </Link>
      </div>

      <AsyncView loading={loading} error={error} onRetry={reload}>
        {data && (
          <div className="order-detail-card">
            <div className="order-detail-header">
              <div>
                <span className="muted">Nomor Pesanan</span>
                <h2>#{data.id}</h2>
              </div>

              <span
                className={`order-status ${String(data.status).toLowerCase()}`}
              >
                {data.status}
              </span>
            </div>

            <div className="order-information">
              <div>
                <span className="muted">Tanggal Pesanan</span>
                <strong>{formatDate(data.created_at)}</strong>
              </div>

              <div>
                <span className="muted">User ID</span>
                <strong>{data.user_id}</strong>
              </div>
            </div>

            <h3>Produk yang Dipesan</h3>

            <div className="order-items">
              {data.items?.map((item) => (
                <div className="order-item" key={item.id}>
                  <div>
                    <strong>{item.product_name}</strong>
                    <p className="muted">
                      {formatRupiah(item.unit_price)} × {item.quantity}
                    </p>
                  </div>

                  <strong>{formatRupiah(item.subtotal)}</strong>
                </div>
              ))}
            </div>

            <div className="order-total">
              <span>Total Pembayaran</span>
              <strong>{formatRupiah(data.total_amount)}</strong>
            </div>

            {data.status === 'PENDING' && (
              <button
                type="button"
                className="order-pay-button"
                onClick={handlePayment}
                disabled={payLoading}
              >
                {payLoading ? 'Memproses...' : 'Bayar Sekarang'}
              </button>
            )}

            {data.status === 'PAID' && (
              <p className="order-paid-message">
                Pesanan ini sudah dibayar.
              </p>
            )}
          </div>
        )}
      </AsyncView>
    </section>
  )
}
