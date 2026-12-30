import { useEffect, useRef, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";

// Video corto y sin sonido (public/videos). Se descarga recién cuando aparece en pantalla y se frena al salir. Con
// «reducir movimiento» o ahorro de datos queda la imagen fija, y se puede reproducir con el botón.
export default function Video({ nombre, alt, ancho = 720, alto = 960 }) {
  const video = useRef(null);
  const [andando, setAndando] = useState(false);
  const frenado = useRef(false); // lo frenó la persona: no vuelve a arrancar solo

  useEffect(() => {
    const v = video.current;
    frenado.current = matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(navigator.connection?.saveData);
    const ojo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!frenado.current) v.play().catch(() => {}); // el navegador puede no dejar: queda la imagen fija
      },
      { threshold: 0.35 },
    );
    ojo.observe(v);
    return () => ojo.disconnect();
  }, []);

  const alternar = () => {
    const v = video.current;
    frenado.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="video">
      <video
        ref={video}
        src={`/videos/${nombre}.mp4`}
        poster={`/videos/${nombre}.webp`}
        width={ancho}
        height={alto}
        aria-label={alt}
        role="img"
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setAndando(true)}
        onPause={() => setAndando(false)}
      />
      <button type="button" onClick={alternar} aria-label={`${andando ? "Pausar" : "Reproducir"} video: ${alt}`}>
        {andando ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
      </button>
    </div>
  );
}
