import officialLogo from '../assets/astera-logo.png'

export default function BrandLogo({ href = '#beranda', theme = 'forest', src, alt = 'ASTERA Flowers & Gift' }) {
  return <a className={`brand brand-${theme}`} href={href} aria-label="ASTERA Flowers and Gift, ke beranda">
    <img className="brand-image" src={src || officialLogo} alt={alt} />
    <span className="brand-wordmark" aria-hidden="true"><span className="brand-wordmark-name">Astera Florist</span><span className="brand-wordmark-tagline">Every Flower Tells a Story</span></span>
  </a>
}
