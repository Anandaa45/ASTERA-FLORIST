import { useEffect, useRef } from 'react'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductImage from './ProductImage.jsx'
import products from '../data/products.js'
import { cartSubtotal } from '../data/cart.js'

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export default function CartDrawer({ cart, onClose, onQuantity, onRemove }) {
  const panel = useRef(null)
  const closeButton = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const controls = [...panel.current.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled)')]
      if (!controls.length) return
      const first = controls[0], last = controls[controls.length - 1]
      if (event.shiftKey && (document.activeElement === first || !panel.current.contains(document.activeElement))) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && (document.activeElement === last || !panel.current.contains(document.activeElement))) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = overflow; previous?.focus() }
  }, [onClose])

  const items = cart.map((entry) => ({ ...products.find((product) => product.slug === entry.id), ...entry }))
  const subtotal = cartSubtotal(cart)
  const priced = subtotal !== null

  return <div className="cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="cart-drawer" ref={panel} role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div className="cart-heading"><div><p className="eyebrow">KOLEKSI PILIHANMU</p><h2 id="cart-title">Tas belanja</h2></div><button ref={closeButton} type="button" className="cart-control" onClick={onClose} aria-label="Tutup tas belanja"><X size={20} /></button></div>
      <p className="cart-disclaimer">Harga sesuai katalog. Konfirmasi ketersediaan kepada florist.</p>
      <div className="cart-content">{items.length ? items.map((item) => <article className="cart-item" key={item.id}>
        <div className="cart-image"><ProductImage image={item.image} alt={`Rangkaian bunga ${item.name}`} /></div>
        <div className="cart-item-details"><h3>{item.name}</h3><p>{Number.isFinite(item.price) ? currency.format(item.price) : 'Harga belum tersedia'}</p><div className="cart-item-actions"><div className="quantity-controls" aria-label={`Kuantitas ${item.name}`}><button type="button" onClick={() => onQuantity(item.id, -1)} disabled={item.quantity <= 1} aria-label={`Kurangi ${item.name}`}><Minus size={16} /></button><span>{item.quantity}</span><button type="button" onClick={() => onQuantity(item.id, 1)} disabled={item.quantity >= 999} aria-label={`Tambah ${item.name}`}><Plus size={16} /></button></div><button className="cart-remove" type="button" onClick={() => onRemove(item.id)} aria-label={`Hapus ${item.name}`}><Trash2 size={17} /> Hapus</button></div></div>
      </article>) : <div className="cart-empty"><h3>Tasmu masih kosong</h3><p>Pilih rangkaian dari koleksi untuk menyimpannya di sini.</p><button type="button" className="button button-dark" onClick={onClose}>Lihat koleksi</button></div>}</div>
      {items.length > 0 && <div className="cart-total"><div><strong>Subtotal</strong><strong>{priced ? currency.format(subtotal) : 'Belum tersedia'}</strong></div><p>{priced ? 'Belum termasuk pengiriman.' : 'Subtotal tersedia setelah semua harga dikonfirmasi.'}</p><Link className="cart-whatsapp" to="/biodata" state={{ cart }}>Isi data pengiriman</Link></div>}
    </section>
  </div>
}
