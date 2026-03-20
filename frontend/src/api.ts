export type Book = {
  id: number
  title: string
  author: string
  priceCents: number
  stock: number
  coverImageUrl: string | null
}

export type CartItem = {
  id: number
  bookId: number
  title: string
  priceCents: number
  quantity: number
  stock: number
  coverImageUrl: string | null
}

export type OrderItem = {
  id: number
  bookId: number
  title: string
  unitPriceCents: number
  quantity: number
  coverImageUrl: string | null
}

export type Order = {
  id: number
  status: string
  totalCents: number
  items: OrderItem[]
}

export type Payment = {
  id: number
  orderId: number
  channel: string
  status: string
  qrPayload: string | null
  qrCodeDataUrl: string | null
}

async function http<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    headers: { 'content-type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (await res.json()) as T
}

export const api = {
  listBooks: () => http<Book[]>('/api/books'),
  getBook: (id: number) => http<Book>(`/api/books/${id}`),

  getCart: () => http<CartItem[]>('/api/cart'),
  addCartItem: (bookId: number, quantity: number) =>
    http<CartItem>('/api/cart/items', { method: 'POST', body: JSON.stringify({ bookId, quantity }) }),
  updateCartItem: (id: number, quantity: number) =>
    http<CartItem>(`/api/cart/items/${id}`, { method: 'PATCH', body: JSON.stringify({ quantity }) }),
  removeCartItem: (id: number) => http<void>(`/api/cart/items/${id}`, { method: 'DELETE' }),

  createOrder: () => http<Order>('/api/orders', { method: 'POST' }),
  listOrders: () => http<Order[]>('/api/orders'),
  getOrder: (id: number) => http<Order>(`/api/orders/${id}`),

  createPayment: (orderId: number, channel: 'WECHAT' | 'ALIPAY' | 'BANK') =>
    http<Payment>(`/api/orders/${orderId}/payments`, { method: 'POST', body: JSON.stringify({ channel }) }),
  getPayment: (id: number) => http<Payment>(`/api/payments/${id}`),
}

export function formatCny(cents: number): string {
  return `¥${(cents / 100).toFixed(2)}`
}

