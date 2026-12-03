
import { request } from './http.js';

const ORDER_URL = import.meta.env.VITE_ORDER_URL;

// Membuat pesanan baru (checkout).
export const createOrder = (orderData) =>
  request(ORDER_URL, '/orders', {
    method: 'POST',
    body: orderData,
  }).then((res) => res.data);

// Mengambil riwayat pesanan pengguna.
export const getOrderHistory = (userId) =>
  request(ORDER_URL, `/orders/user/${userId}`)
    .then((res) => res.data);

// Mengambil detail pesanan.
export const getOrderDetail = (orderId) =>
  request(ORDER_URL, `/orders/${orderId}`)
    .then((res) => res.data);

// Memproses pembayaran pesanan.
export const payOrder = (orderId) =>
  request(ORDER_URL, `/orders/${orderId}/pay`, {
    method: 'PATCH',
  }).then((res) => res.data);
