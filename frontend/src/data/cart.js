import products from './products.js'

export const CART_KEY = 'astera-cart-v1'

export function readCart(storage) {
  try {
    const saved = JSON.parse(storage.getItem(CART_KEY) || '[]')
    if (!Array.isArray(saved)) return []
    const quantities = new Map()
    for (const item of saved) {
      if (products.some((product) => product.slug === item?.id) && Number.isSafeInteger(item.quantity) && item.quantity > 0) {
        quantities.set(item.id, Math.min(999, (quantities.get(item.id) || 0) + item.quantity))
      }
    }
    return [...quantities].map(([id, quantity]) => ({ id, quantity }))
  } catch {
    return []
  }
}

export function changeQuantity(cart, id, amount) {
  const item = cart.find((entry) => entry.id === id)
  if (!item) return amount > 0 ? [...cart, { id, quantity: 1 }] : cart
  return cart.map((entry) => entry.id === id ? { ...entry, quantity: Math.max(1, Math.min(999, entry.quantity + amount)) } : entry)
}

export function cartSubtotal(cart) {
  let total = 0
  for (const item of cart) {
    const product = products.find((entry) => entry.slug === item.id)
    if (!product || !Number.isFinite(product.price) || product.price < 0) return null
    total += product.price * item.quantity
  }
  return total
}

export function orderMessage(cart, customer) {
  const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
  const subtotal = cartSubtotal(cart)
  return [
    'Halo ASTERA, saya ingin memesan:',
    ...cart.map((entry) => {
      const product = products.find((item) => item.slug === entry.id)
      return `${product.name} x ${entry.quantity} - ${currency.format(product.price * entry.quantity)}`
    }),
    `Subtotal: ${subtotal === null ? 'Belum tersedia' : currency.format(subtotal)}`,
    `Nama pemesan: ${customer.name}`,
    `No. HP atau email: ${customer.phone}`,
    `Tanggal kirim: ${customer.date}`,
    `Waktu pengiriman: ${customer.time}`,
    `Alamat pengiriman: ${customer.address}`,
    `Ucapan: ${customer.greeting}`,
    `Dari: ${customer.sender}`,
    'Mohon konfirmasi ketersediaan dan biaya pengiriman.',
  ].join('\n')
}
