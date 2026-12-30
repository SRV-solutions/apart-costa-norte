import { useLayoutEffect, useRef } from "react";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";

// Fotos en grande. <dialog> ya resuelve el foco, Escape y que no se pueda tocar lo de atrás.
export default function Galeria({ nombre, fotos, indice, mover, cerrar }) {
  const dialogo = useRef(null);
  const toque = useRef(0);
  const [foto, alt] = fotos[indice];
  const paso = (n) => mover((indice + n + fotos.length) % fotos.length);

  // Layout: al cerrar corre antes de que React saque el <dialog>, y el foco vuelve al botón que lo abrió
  useLayoutEffect(() => {
    const d = dialogo.current;
    d.showModal();
    document.documentElement.classList.add("sin-scroll");
    return () => {
      d.close();
      document.documentElement.classList.remove("sin-scroll");
    };
  }, []);

  return (
    <dialog
      ref={dialogo}
      className="galeria"
      aria-label={`Fotos: ${nombre}`}
      onCancel={(e) => {
        e.preventDefault();
        cerrar();
      }}
      onClick={(e) => e.target === dialogo.current && cerrar()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") paso(1);
        if (e.key === "ArrowLeft") paso(-1);
      }}
      onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - toque.current;
        if (Math.abs(d) > 50) paso(d < 0 ? 1 : -1);
      }}
    >
      <figure>
        <img src={`/fotos/${foto}.webp`} alt={alt} />
        <figcaption aria-live="polite">
          <span>{alt}</span>
          <span>
            {indice + 1} de {fotos.length}
          </span>
        </figcaption>
      </figure>
      <button className="galeria-boton cerrar" type="button" onClick={cerrar} aria-label="Cerrar">
        <LuX aria-hidden="true" />
      </button>
      <button className="galeria-boton antes" type="button" onClick={() => paso(-1)} aria-label="Foto anterior">
        <LuChevronLeft aria-hidden="true" />
      </button>
      <button className="galeria-boton despues" type="button" onClick={() => paso(1)} aria-label="Foto siguiente">
        <LuChevronRight aria-hidden="true" />
      </button>
    </dialog>
  );
}
