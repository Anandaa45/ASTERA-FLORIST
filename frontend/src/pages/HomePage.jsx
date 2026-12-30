import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategorySection from '../components/CategorySection.jsx'
import ProductSection from '../components/ProductSection.jsx'
import Benefits from '../components/Benefits.jsx'
import Testimonial from '../components/Testimonial.jsx'
import Footer from '../components/Footer.jsx'
import CartDrawer from '../components/CartDrawer.jsx'
import { CART_KEY, changeQuantity, readCart } from '../data/cart.js'
import '../styles/HomePage.css'
import '../styles/CartDrawer.css'

export default function HomePage() {
  const { state } = useLocation()
  const [cart, setCart] = useState(() => {
    let saved = []
    try { saved = readCart(window.localStorage) } catch { /* Cart remains available for this session. */ }
    return state?.productId && !saved.some((item) => item.id === state.productId) ? changeQuantity(saved, state.productId, 1) : saved
  })
  const [cartOpen, setCartOpen] = useState(() => Boolean(state?.productId))
  const [category, setCategory] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const closeCart = useCallback(() => setCartOpen(false), [])
  useEffect(() => { try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)) } catch { /* Cart remains available for this session. */ } }, [cart])
  const selectCategory = (slug) => { setCategory(slug); setSearchQuery('') }
  return <>
    <Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} searchQuery={searchQuery} onSearchChange={setSearchQuery} onOpenCart={() => setCartOpen(true)} onSelectCategory={selectCategory} />
    <main><Hero /><CategorySection onSelectCategory={selectCategory} /><ProductSection category={category} onSelectCategory={selectCategory} searchQuery={searchQuery} onAdd={(product) => setCart((current) => changeQuantity(current, product.slug, 1))} /><Benefits /><Testimonial /></main>
    <Footer />
    {cartOpen && <CartDrawer cart={cart} onClose={closeCart} onQuantity={(id, amount) => setCart((current) => changeQuantity(current, id, amount))} onRemove={(id) => setCart((current) => current.filter((item) => item.id !== id))} />}
  </>
}
