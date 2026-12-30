import { useState } from 'react'

export default function ProductImage({ image, src, alt, ...props }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className="image-fallback" role="img" aria-label={`${alt}, gambar tidak tersedia`}>Gambar tidak tersedia</div>
    : <img src={src || image} alt={alt} onError={() => setFailed(true)} {...props} />
}
