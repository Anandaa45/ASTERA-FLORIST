import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import products from '../data/products.js'
import ProductImage from './ProductImage.jsx'
const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export default function ProductSection({ searchQuery = '', category, onSelectCategory, onAdd }) {
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('id')
  const visibleProducts = products.filter((product) => (!category || product.categorySlug === category) && `${product.name} ${product.category}`.toLocaleLowerCase('id').includes(normalizedQuery))

  return <section className="section products" id="koleksi">
    <div className="section-heading">
      <div><p className="eyebrow">DIPILIH DENGAN HATI</p><h2>Koleksi <em>pilihan.</em></h2></div>
      <a href="#koleksi" className="text-link" onClick={() => onSelectCategory('')}>Lihat semua koleksi <ArrowRight size={16} aria-hidden="true" /></a>
    </div>
    {(normalizedQuery || category) && <p className="product-results" role="status">{visibleProducts.length ? `${visibleProducts.length} rangkaian ditemukan${normalizedQuery ? ` untuk "${searchQuery}"` : ''}.` : 'Belum ada rangkaian yang cocok.'} {category && <button type="button" className="filter-reset" onClick={() => onSelectCategory('')}>Tampilkan semua produk</button>}</p>}
    {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.name}>
      <div className="product-image"><ProductImage image={product.image} alt={`Rangkaian bunga ${product.name}`} loading="lazy" /><button type="button" className="quick-add" onClick={() => onAdd(product)} aria-label={`Tambahkan ${product.name} ke tas`}><Plus size={18} aria-hidden="true" /></button></div>
      <p className="product-category">{product.category}</p><div className="product-meta"><h3>{product.name}</h3><span>{currency.format(product.price)}</span></div><p className="product-description">{product.description}</p><Link className="text-link" to={`/pesan/${product.slug}`}>Keterangan barang <ArrowRight size={15} aria-hidden="true" /></Link>
    </article>)}</div> : <div className="product-empty"><p>Coba kata kunci lain atau jelajahi kategori bunga.</p><a className="text-link" href="#kategori">Jelajahi kategori <ArrowRight size={15} aria-hidden="true" /></a></div>}

    <div className="order-guide" id="cara-pemesanan">
      <div className="order-guide-heading"><p className="eyebrow">LANGKAH SEDERHANA</p><h3>Cara pemesanan</h3></div>
      <ol><li><span>01</span><p>Pilih rangkaian dan masukkan ke keranjang.</p></li><li><span>02</span><p>Isi data pengiriman, ucapan, dan nama pengirim.</p></li><li><span>03</span><p>Lanjutkan ke WhatsApp untuk mengirim pesanan dan konfirmasi dengan florist.</p></li></ol>
    </div>
  </section>
}
