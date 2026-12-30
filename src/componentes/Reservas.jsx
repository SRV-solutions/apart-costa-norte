import { RESERVAS } from "../datos/apart";
import IconoMarca from "./IconoMarca";
import Titulo from "./Titulo";

// Condiciones a la vista, antes del formulario
export default function Reservas() {
  return (
    <section id="reservas" className="seccion">
      <div className="ancho">
        <Titulo icono="estrella" etiqueta="Reservas y pagos" texto="Las condiciones, claras antes de señar. Todo se confirma por WhatsApp: acá no se paga nada.">
          Antes de reservar
        </Titulo>
        <div className="condiciones">
          {RESERVAS.map((c) => (
            <article id={c.id} key={c.id}>
              <h3>
                <IconoMarca nombre={c.icono} /> {c.nombre}
              </h3>
              {c.grupos.map((g) => (
                <div key={g.puntos[0]}>
                  {g.titulo && <h4>{g.titulo}</h4>}
                  <ul>
                    {g.puntos.map((punto) => (
                      <li key={punto}>{punto}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
