import { ArrowUp, MapPin } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import BrandLogo from './BrandLogo.jsx'
export default function Footer() {
  const { pathname } = useLocation()
  const homeHref = (hash) => pathname === '/' ? hash : `/${hash}`
  return <footer className="footer" id="kontak"><div className="footer-main"><div className="footer-brand"><BrandLogo href={homeHref('#beranda')} theme="light" /></div><div className="footer-location"><p className="footer-label">AREA LAYANAN</p><p><MapPin size={15} aria-hidden="true" /> Kota &amp; Kabupaten Kediri,<br /><span>Jawa Timur, Indonesia</span></p></div><div className="footer-social"><p className="footer-label">PESANAN &amp; INFORMASI</p><span className="footer-note">Kanal kontak ASTERA akan tersedia di sini.</span><span className="footer-note" id="informasi-pesanan">Informasi pelacakan pesanan menyusul.</span></div><a className="back-top" href="#page-top" aria-label="Kembali ke atas"><ArrowUp size={16} aria-hidden="true" /></a></div><div className="footer-bottom"><span>ASTERA Flowers &amp; Gift</span><span>Dirangkai dengan cinta di Kediri</span></div></footer>
}
