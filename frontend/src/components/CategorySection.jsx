import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import ProductImage from './ProductImage.jsx'
const categories = [
  { name: 'Standing Flower', slug: 'standing-flower', desc: 'Bunga segar untuk berbagai acara', image: '/images/products/standing-flower-b.png' },
  { name: 'Papan Ucapan', slug: 'papan-ucapan', desc: 'Papan banner dan styrofoam', image: '/images/products/papan-banner-550000.png' },
]

export default function CategorySection({ onSelectCategory }) {
  const trackRef = useRef(null)
  const [canScrollBack, setCanScrollBack] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(true)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const updateControls = () => {
      setCanScrollBack(track.scrollLeft > 2)
      setCanScrollForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 2)
    }
    updateControls()
    track.addEventListener('scroll', updateControls, { passive: true })
    window.addEventListener('resize', updateControls)
    return () => {
      track.removeEventListener('scroll', updateControls)
      window.removeEventListener('resize', updateControls)
    }
  }, [])

  const scrollCategories = (direction) => {
    const track = trackRef.current
    const firstCard = track?.querySelector('.category-card')
    if (!track || !firstCard) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    track.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior })
  }

  return <section className="section categories" id="kategori">
    <div className="section-heading">
      <div><p className="eyebrow">PILIHAN UNTUK SETIAP CERITA</p><h2>Temukan <em>maknanya.</em></h2></div>
      <div className="category-heading-side">
        <p className="section-intro">Dari ucapan selamat hingga ungkapan kasih, ada rangkaian untuk setiap rasa.</p>
        <div className="category-controls" aria-label="Navigasi kategori">
          <button type="button" onClick={() => scrollCategories(-1)} aria-label="Kategori sebelumnya" disabled={!canScrollBack}><ArrowLeft size={17} aria-hidden="true" /></button>
          <button type="button" onClick={() => scrollCategories(1)} aria-label="Kategori berikutnya" disabled={!canScrollForward}><ArrowRight size={17} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
    <div className="category-grid" ref={trackRef} role="region" aria-label="Kategori rangkaian bunga">
      {categories.map((item, i) => <a className="category-card" id={`kategori-${item.slug}`} href="#koleksi" key={item.name} onClick={() => onSelectCategory(item.slug)}>
        <ProductImage image={item.image} alt={`Inspirasi ${item.name.toLowerCase()}`} loading="lazy" />
        <span className="category-index">0{i + 1}</span>
        <div className="category-info"><div><h3>{item.name}</h3><p>{item.desc}</p></div><span className="round-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span></div>
      </a>)}
    </div>
  </section>
}
