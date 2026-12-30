import { useState } from "react";
import { LuCheck, LuImages, LuUsers } from "react-icons/lu";
import { INCLUIDO, OPCIONALES, UNIDADES } from "../datos/apart";
import { sirve } from "../datos/consulta";
import { adicionalDe, pesos, tarifaDe } from "../datos/ejemplos";
import Ejemplo from "./Ejemplo";
import Foto from "./Foto";
import Galeria from "./Galeria";
import Titulo from "./Titulo";

function Tarifa({ id }) {
  const tarifa = tarifaDe(id);
  if (!tarifa) return null;
  return (
    <p className="tarifa">
      <strong>{pesos(tarifa.precio)}</strong> por persona, por noche <Ejemplo dato={tarifa} />
    </p>
  );
}

function Adicional({ id }) {
  const adicional = adicionalDe(id);
  if (!adicional) return null;
  return (
    <dd>
      <strong>{adicional.texto}</strong> <Ejemplo dato={adicional} />
    </dd>
  );
}

export default function Unidades({ personas, cambiar }) {
  const [galeria, setGaleria] = useState(null); // { unidad, indice }

  // Si no entran todas las personas elegidas, se ajusta a lo que admite la unidad
  const elegir = (u) => cambiar({ unidad: u.id, ...(!sirve(u, personas) && { personas: u.max }) });

  return (
    <section id="unidades" className="seccion">
      <div className="ancho">
        <Titulo icono="cama" etiqueta="Unidades y servicios" texto="Tres tipos de unidad, todas con baño privado y aire frío-calor.">
          Elegí tu lugar
        </Titulo>
        <div className="unidades">
          {UNIDADES.map((u) => (
            <article className="unidad" key={u.id}>
              <div className="unidad-fotos">
                <ul className="deslizable" aria-label={`Fotos: ${u.nombre}`}>
                  {u.fotos.map(([foto, alt, ancho], i) => (
                    <li key={foto}>
                      <button type="button" onClick={() => setGaleria({ unidad: u, indice: i })}>
                        <Foto nombre={foto} alt={alt} ancho={ancho} sizes="(min-width: 960px) 30vw, (min-width: 640px) 46vw, 92vw" />
                      </button>
                    </li>
                  ))}
                </ul>
                <button className="unidad-ver" type="button" onClick={() => setGaleria({ unidad: u, indice: 0 })}>
                  <LuImages aria-hidden="true" /> Ver {u.fotos.length} fotos
                </button>
              </div>
              <h3>{u.nombre}</h3>
              <p className="unidad-capacidad">
                <LuUsers aria-hidden="true" /> {u.capacidad}
              </p>
              <p>{u.texto}</p>
              <Tarifa id={u.id} />
              <a className="boton borde" href="#consultar" onClick={() => elegir(u)}>
                Consultar {u.nombre.toLowerCase()}
              </a>
            </article>
          ))}
        </div>

        <div className="servicios">
          <div>
            <h3>Incluido en tu estadía</h3>
            <ul className="incluido">
              {INCLUIDO.map((i) => (
                <li key={i}>
                  <LuCheck aria-hidden="true" /> {i}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Si querés sumar</h3>
            <dl className="opcionales">
              {OPCIONALES.map((o) => (
                <div key={o.id}>
                  <dt>{o.nombre}</dt>
                  <dd>{o.texto}</dd>
                  <Adicional id={o.id} />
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
