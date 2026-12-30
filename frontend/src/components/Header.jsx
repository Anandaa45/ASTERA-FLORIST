import { useEffect, useRef, useState } from 'react'
import { ChevronDown, CircleHelp, MapPin, Menu, PackageSearch, Search, ShoppingBag, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import BrandLogo from './BrandLogo.jsx'

const categories = [
  ['Papan Ucapan', 'papan-ucapan'],
  ['Standing Flower', 'standing-flower'],
]

const links = [
  ['Beranda', '#beranda'],
  ['Tentang Kami', '#tentang'],
  ['Cara Pemesanan', '#cara-pemesanan'],
  ['Testimoni', '#cerita'],
  ['Kontak', '#kontak'],
]

export default function Header({ cartCount, searchQuery, onSearchChange, onOpenCart, onSelectCategory }) {
  const { pathname } = useLocation()
  const homeHref = (hash) => pathname === '/' ? hash : `/${hash}`
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchInputRef = useRef(null)

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setCategoriesOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const closeNavigation = () => {
    setMenuOpen(false)
    setCategoriesOpen(false)
  }

  const submitSearch = (event) => {
    event.preventDefault()
    closeNavigation()
    setSearchOpen(false)
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById('koleksi')?.scrollIntoView({ behavior, block: 'start' })
  }

  return <header className="site-header" id="page-top">
    <div className="utility-bar">
      <p><MapPin size={15} aria-hidden="true" /> Pengiriman khusus Kota &amp; Kabupaten Kediri</p>
      <div className="utility-links">
        <a href="#kontak"><CircleHelp size={15} aria-hidden="true" /> Bantuan</a>
        <a href="#informasi-pesanan"><PackageSearch size={15} aria-hidden="true" /> Lacak Pesanan</a>
      </div>
    </div>

    <div className="header-main">
      <BrandLogo href={homeHref('#beranda')} />

      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navigasi utama">
        <a href={homeHref('#beranda')} onClick={closeNavigation}>Beranda</a>
        <div className="nav-category">
          <a href={homeHref('#kategori')} onClick={closeNavigation}>Kategori</a>
          <button type="button" className="category-menu-toggle" aria-label={categoriesOpen ? 'Tutup pilihan kategori' : 'Buka pilihan kategori'} aria-expanded={categoriesOpen} onClick={() => setCategoriesOpen((isOpen) => !isOpen)}>
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          {categoriesOpen && <div className="category-menu">{categories.map(([name, slug]) => <a key={slug} href={homeHref('#koleksi')} onClick={() => { onSelectCategory(slug); closeNavigation() }}>{name}</a>)}</div>}
        </div>
        {links.slice(1).map(([label, href]) => <a key={href} href={homeHref(href)} onClick={closeNavigation}>{label}</a>)}
      </nav>

      <div className="header-actions">
        <button className="header-icon-button search-toggle" type="button" aria-label={searchOpen ? 'Tutup pencarian' : 'Cari rangkaian'} aria-expanded={searchOpen} onClick={() => { setSearchOpen((isOpen) => !isOpen); setMenuOpen(false) }}>
          {searchOpen ? <X size={23} aria-hidden="true" /> : <Search size={23} aria-hidden="true" />}
        </button>
        <button type="button" className="header-icon-button cart-link" onClick={onOpenCart} aria-label={`Buka tas belanja, ${cartCount} item`} aria-haspopup="dialog">
          <ShoppingBag size={23} aria-hidden="true" />
          <span className="cart-count" aria-hidden="true">{cartCount}</span>
          <span className="sr-only" aria-live="polite">Tas Anda berisi {cartCount} item</span>
        </button>
        <button className="header-icon-button menu-toggle" type="button" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={menuOpen} onClick={() => { setMenuOpen((isOpen) => !isOpen); setCategoriesOpen(false) }}>
          {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>
    </div>

    {searchOpen && <form className="header-search" role="search" onSubmit={submitSearch}>
      <label className="sr-only" htmlFor="product-search">Cari rangkaian bunga</label>
      <Search size={18} aria-hidden="true" />
      <input id="product-search" ref={searchInputRef} type="search" value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="Cari rangkaian bunga..." />
      {searchQuery && <button type="button" onClick={() => { onSearchChange(''); searchInputRef.current?.focus() }}>Hapus</button>}
      <button className="search-submit" type="submit">Cari</button>
    </form>}
  </header>
}
