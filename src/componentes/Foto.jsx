// Foto con versión chica para el celular (las dos salen de public/fotos)
export default function Foto({ nombre, alt, ancho = 1080, alto = 1349, chica = 640, sizes = "100vw", prioridad = false, className }) {
  return (
    <img
      className={className}
      src={`/fotos/${nombre}.webp`}
      srcSet={`/fotos/${nombre}-chica.webp ${chica}w, /fotos/${nombre}.webp ${ancho}w`}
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
