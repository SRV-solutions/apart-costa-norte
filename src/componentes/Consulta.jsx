import { useState } from "react";
import { LuMail, LuMapPin, LuMessageCircle, LuPhone } from "react-icons/lu";
import { CONTACTO, OPCIONALES, UNIDADES } from "../datos/apart";
import { errorDeFechas, linkWhatsapp, mensaje, noches, sirve } from "../datos/consulta";
import Fechas from "./Fechas";

export default function Consulta({ consulta, cambiar }) {
  const [enviado, setEnviado] = useState(false);
  const { llegada, salida, personas, unidad, extras } = consulta;
  const error = errorDeFechas(llegada, salida);
  const chicas = UNIDADES.filter((u) => !sirve(u, personas));
  const cantidad = error ? 0 : noches(llegada, salida);

  const mostrarError = error && (enviado || (llegada && salida));
  const resumen = cantidad
    ? `${cantidad} noches para ${personas} ${personas === 1 ? "persona" : "personas"}.`
    : "Si todavía no tenés fecha, consultanos igual.";

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(true);
    if (!error) window.open(linkWhatsapp(mensaje(consulta)), "_blank", "noopener");
  };

  const marcar = (id) => cambiar({ extras: extras.includes(id) ? extras.filter((x) => x !== id) : [...extras, id] });

  return (
    <section id="consultar" className="seccion consultar">
      <div className="ancho consultar-grilla">
        <div>
          <h2>Contanos cuándo venís</h2>
          <p className="bajada">Armamos el mensaje con lo que elijas y se abre tu WhatsApp. Te respondemos con disponibilidad y tarifa.</p>
          <ul className="contacto">
            <li>
              <LuMessageCircle aria-hidden="true" />
              <span>
                <a href={`https://wa.me/${CONTACTO.whatsapp}`} target="_blank" rel="noopener">{CONTACTO.whatsappVisible}</a>
                <a href={`https://wa.me/${CONTACTO.whatsapp2}`} target="_blank" rel="noopener">{CONTACTO.whatsapp2Visible}</a>
              </span>
            </li>
            <li>
              <LuPhone aria-hidden="true" />
              <a href={`tel:${CONTACTO.telefono}`}>{CONTACTO.telefonoVisible}</a>
            </li>
            <li>
              <LuMail aria-hidden="true" />
              <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>
            </li>
            <li>
              <LuMapPin aria-hidden="true" />
              <a href={CONTACTO.mapa} target="_blank" rel="noopener">{CONTACTO.direccion}</a>
            </li>
          </ul>
        </div>

        <form className="formulario" onSubmit={enviar} noValidate>
          <div className="formulario-fechas">
            <Fechas id="consulta" consulta={consulta} cambiar={cambiar} />
          </div>
          <fieldset>
            <legend>Unidad</legend>
            <div className="opciones">
              <label className="opcion">
                <input type="radio" name="unidad" checked={!unidad} onChange={() => cambiar({ unidad: "" })} />
                <span>La que me recomienden</span>
              </label>
              {UNIDADES.map((u) => (
                <label className="opcion" key={u.id}>
                  <input type="radio" name="unidad" checked={unidad === u.id} disabled={!sirve(u, personas)} onChange={() => cambiar({ unidad: u.id })} />
                  <span>
                    {u.nombre}, hasta {u.max}
                  </span>
                </label>
              ))}
            </div>
            {chicas.length > 0 && (
              <p className="opciones-nota">
                Para {personas} personas {chicas.length > 1 ? "quedan chicos" : "queda chico"}: {chicas.map((u) => u.nombre.toLowerCase()).join(" y ")}.
              </p>
            )}
          </fieldset>
          <fieldset>
            <legend>Me interesa sumar</legend>
            <div className="opciones">
              {OPCIONALES.map((o) => (
                <label className="opcion" key={o.id}>
                  <input type="checkbox" checked={extras.includes(o.id)} onChange={() => marcar(o.id)} />
                  <span>{o.nombre}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className={mostrarError ? "aviso error" : "aviso"} role="status">
            {mostrarError ? error : resumen}
          </p>
          <button className="boton" type="submit">
            <LuMessageCircle aria-hidden="true" /> Consultar por WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
