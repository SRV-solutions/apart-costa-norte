// Foto con versión chica para el celular (las dos salen de public/fotos)
export default function Foto({ nombre, alt, ancho = 1200, alto = 1600, sizes = "100vw", prioridad = false, className }) {
  return (
    <img
      className={className}
      src={`/fotos/${nombre}.webp`}
      srcSet={`/fotos/${nombre}-chica.webp 640w, /fotos/${nombre}.webp ${ancho}w`}
      sizes={sizes}
      width={ancho}
      height={alto}
      alt={alt}
      loading={prioridad ? "eager" : "lazy"}
      fetchpriority={prioridad ? "high" : undefined}
      decoding="async"
    />
  );
}
