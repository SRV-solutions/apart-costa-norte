import { useState } from "react";
import { LuCheck, LuImages } from "react-icons/lu";
import { AMBIENTES, EQUIPAMIENTO_VARIABLE, INCLUIDO, OPCIONALES, UNIDADES } from "../datos/apart";
import { sirve } from "../datos/consulta";
import Foto from "./Foto";
import Galeria from "./Galeria";
import Titulo from "./Titulo";

export default function Unidades({ personas, cambiar }) {
  const [galeria, setGaleria] = useState(null); // { unidad, indice }

  // Si no entran todas las personas elegidas, se ajusta a lo que admite la unidad
  const elegir = (id) => {
    const u = UNIDADES.find((x) => x.id === id);
    cambiar({ unidad: id, ...(u && !sirve(u, personas) && { personas: u.max }) });
  };

  return (
    <section id="unidades" className="seccion">
      <div className="ancho">
        <Titulo icono="cama" etiqueta="Unidades y servicios" texto="Doce unidades, para parejas, familias y grupos de hasta seis personas.">
          Elegí tu lugar
        </Titulo>
        <ul className="tipos">
          {UNIDADES.map((u) => (
            <li key={u.id}>
              <strong>{u.nombre}</strong>
              <span>{u.max} personas</span>
              <span>
                {u.cantidad} {u.cantidad > 1 ? "unidades" : "unidad"}
              </span>
              <span className="tipos-detalle">{u.detalle}</span>
              <a href="#consultar" onClick={() => elegir(u.id)} aria-label={`Consultar ${u.nombre.toLowerCase()}`}>
                Consultar
              </a>
            </li>
          ))}
        </ul>
        <h3 className="unidades-titulo">Miralas por dentro</h3>
        <div className="unidades">
          {AMBIENTES.map((u) => (
            <article className="unidad" key={u.id}>
              <div className="unidad-fotos">
                <ul className="deslizable" aria-label={`Fotos: ${u.nombre}`}>
                  {u.fotos.map(([foto, alt, ancho], i) => (
                    <li key={foto}>
                      <button type="button" onClick={() => setGaleria({ unidad: u, indice: i })}>
                        <Foto nombre={foto} alt={alt} ancho={ancho} sizes="(min-width: 640px) 46vw, 92vw" />
                      </button>
                    </li>
                  ))}
                </ul>
                <button className="unidad-ver" type="button" onClick={() => setGaleria({ unidad: u, indice: 0 })}>
                  <LuImages aria-hidden="true" /> Ver {u.fotos.length} fotos
                </button>
              </div>
              <h4>{u.nombre}</h4>
              <p>{u.texto}</p>
              <a className="boton borde" href="#consultar" onClick={() => elegir(u.unidad)}>
                Consultar {u.nombre.toLowerCase()}
              </a>
            </article>
          ))}
        </div>

        <div className="servicios">
          <div>
            <h3>En todas las unidades</h3>
            <ul className="incluido">
              {INCLUIDO.map((i) => (
                <li key={i}>
                  <LuCheck aria-hidden="true" /> {i}
                </li>
              ))}
            </ul>
            <p className="variable">{EQUIPAMIENTO_VARIABLE}</p>
          </div>
          <div>
            <h3>Adicionales opcionales</h3>
            <p className="variable">No están incluidos: se piden con consulta previa.</p>
            <dl className="opcionales">
              {OPCIONALES.map((o) => (
                <div key={o.id}>
                  <dt>{o.nombre}</dt>
                  <dd>{o.texto}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      {galeria && (
        <Galeria
          nombre={galeria.unidad.nombre}
          fotos={galeria.unidad.fotos}
          indice={galeria.indice}
          mover={(indice) => setGaleria({ ...galeria, indice })}
          cerrar={() => setGaleria(null)}
        />
      )}
    </section>
  );
}
