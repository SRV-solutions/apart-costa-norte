import { LuMapPin } from "react-icons/lu";
import { CONTACTO, DISTANCIAS, PASEOS } from "../datos/apart";
import Foto from "./Foto";

const TOTAL = DISTANCIAS.at(-1).metros;

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="seccion">
      <div className="ancho">
        <div className="titulo">
          <h2>Salís caminando a todo</h2>
          <p>Las Termas, el lago y la terminal quedan a menos de cuatro cuadras.</p>
        </div>
        <ol className="distancias">
          {DISTANCIAS.map((d) => (
            <li key={d.nombre} style={{ "--lugar": d.metros / TOTAL }}>
              <strong>{d.nombre}</strong>
              <span>{d.texto}</span>
            </li>
          ))}
        </ol>
        <div className="paseos">
          {PASEOS.map((p) => (
            <article key={p.nombre}>
              <Foto nombre={p.foto} alt={p.alt} ancho={800} alto={600} chica={480} sizes="(min-width: 760px) 50vw, 100vw" />
              <h3>{p.nombre}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
        <a className="boton borde" href={CONTACTO.mapa} target="_blank" rel="noopener">
          <LuMapPin aria-hidden="true" /> Cómo llegar
        </a>
      </div>
    </section>
  );
}
