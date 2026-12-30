import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo.jsx'
import { orderMessage, readCart } from '../data/cart.js'
import '../styles/OrderPage.css'

export default function BiodataPage() {
  const { state } = useLocation()
  const [cart] = useState(() => {
    try {
      return readCart(state?.cart ? { getItem: () => JSON.stringify(state.cart) } : window.localStorage)
    } catch { return [] }
  })

  const submit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const address = event.currentTarget.elements.address
    if (!data.get('address').trim()) { address.setCustomValidity('Masukkan alamat pengiriman'); address.reportValidity(); return }
    const greeting = event.currentTarget.elements.greeting
    if (!data.get('greeting').trim()) { greeting.setCustomValidity('Masukkan ucapan'); greeting.reportValidity(); return }
    const message = orderMessage(cart, { name: data.get('name').trim(), phone: data.get('phone').trim(), date: data.get('date'), time: data.get('time'), address: data.get('address').trim(), greeting: data.get('greeting').trim(), sender: data.get('sender').trim() })
    window.open(`https://wa.me/6285755464423?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return <>
    <header className="order-header"><BrandLogo href="/" /><Link to="/">Kembali ke koleksi</Link></header>
    <main className="biodata-page">
      <p className="order-kicker">ASTERA FLOWERS &amp; GIFT</p>
      <h1>Lengkapi data pengiriman</h1>
      {cart.length ? <><p>Isi data berikut untuk menyiapkan pesan pesanan melalui WhatsApp.</p>
        <form className="order-form" onSubmit={submit}>
          <label>Nama pemesan <span>*</span><input name="name" autoComplete="name" required pattern=".*\S.*" title="Masukkan nama pemesan" /></label>
          <label>No. HP atau email <span>*</span><input name="phone" autoComplete="on" required pattern=".*\S.*" title="Masukkan nomor HP atau email" /></label>
          <label>Tanggal kirim <span>*</span><input name="date" type="date" required /></label>
          <label>Waktu pengiriman <span>*</span><input name="time" type="time" required /></label>
          <label className="order-full">Alamat pengiriman <span>*</span><textarea name="address" autoComplete="street-address" rows="3" required onChange={(event) => event.currentTarget.setCustomValidity('')} /></label>
          <label className="order-full">Ucapan <span>*</span><textarea name="greeting" rows="4" required onChange={(event) => event.currentTarget.setCustomValidity('')} /></label>
          <label className="order-full">Dari <span>*</span><input name="sender" required pattern=".*\S.*" title="Masukkan nama pengirim" /></label>
          <button className="order-submit order-full" type="submit">Lanjutkan ke WhatsApp</button>
          <p className="order-privacy order-full">Pesan akan terbuka di WhatsApp untuk diperiksa sebelum dikirim.</p>
        </form>
      </> : <><p>Keranjang masih kosong. Pilih barang terlebih dahulu.</p><Link to="/">Kembali ke koleksi</Link></>}
    </main>
  </>
}
