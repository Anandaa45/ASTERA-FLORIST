import { Link, useNavigate, useParams } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo.jsx'
import ProductImage from '../components/ProductImage.jsx'
import products from '../data/products.js'
import '../styles/OrderPage.css'

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export default function OrderPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.slug === slug)
  if (!product) return <main className="order-page order-not-found"><h1>Produk tidak ditemukan</h1><Link to="/">Kembali ke koleksi</Link></main>

  return <>
    <header className="order-header"><BrandLogo href="/" /><Link to="/#koleksi">Kembali ke koleksi</Link></header>
    <main className="order-page">
      <section className="order-product" aria-label={`Foto ${product.name}`}>
        <div className="order-product-image"><ProductImage image={product.image} alt={`Foto ${product.name}`} /></div>
      </section>
      <section className="order-form-section" aria-labelledby="order-product-title">
        <p className="order-kicker">{product.category}</p><h1 id="order-product-title">{product.name}</h1>
        <p className="order-price">{currency.format(product.price)}</p>
        <div className="order-details"><h2>Keterangan barang</h2><p>{product.description}</p></div>
        <p className="order-note">Harga belum termasuk pengiriman. Ketersediaan dapat dikonfirmasi melalui WhatsApp.</p>
        <button className="order-submit" type="button" onClick={() => navigate('/', { state: { productId: product.slug } })}>Lanjutkan ke keranjang</button>
      </section>
    </main>
  </>
}
