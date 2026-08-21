const ANCHOS_CARD = [480, 800, 1200]

/**
 * Imagen responsive optimizada: AVIF → WebP → JPG, con srcset por ancho.
 * Los archivos viven en /public/img generados a partir de las fotos originales.
 */
export default function Pic({
  nombre,
  alt,
  anchos = ANCHOS_CARD,
  sizes = '(max-width: 700px) 94vw, 420px',
  eager = false,
  className,
}) {
  const fb = anchos[Math.min(1, anchos.length - 1)]
  const set = (ext) => anchos.map((a) => `/img/${nombre}-${a}.${ext} ${a}w`).join(', ')
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/img/${nombre}-${fb}.jpg`}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        decoding="async"
        draggable="false"
      />
    </picture>
  )
}
