import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { BOOKING } from "../datos/apart";
import { abrirWhatsapp, errorDeFechas } from "../datos/consulta";
import Fechas from "./Fechas";
import Foto from "./Foto";
import Simbolo from "./Simbolo";

export default function Portada({ consulta, cambiar }) {
  const [enviado, setEnviado] = useState(false);
  const error = errorDeFechas(consulta.llegada, consulta.salida);

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(true);
    if (!error) abrirWhatsapp(consulta);
  };

  return (
    <section className="portada">
      <div className="ancho portada-grilla">
        <div className="portada-texto">
          <Simbolo />
          <h1>Tu pausa a&nbsp;50&nbsp;metros de las Termas de&nbsp;Federación</h1>
          <p className="bajada">Apart hotel familiar · Piscina, jardín y descanso en zona residencial tranquila.</p>
          <a className="puntaje" href={BOOKING.link} target="_blank" rel="noopener">
            <strong>{BOOKING.puntaje}</strong>
            <span>
              de {BOOKING.sobre} en {BOOKING.sitio}, {BOOKING.cantidad}
            </span>
          </a>
        </div>
        <Foto
          className="portada-foto"
          nombre="portada"
          alt="Piscina de Apart Costa Norte con reposeras, palmeras y las unidades detrás"
          sizes="(min-width: 960px) 44vw, 100vw"
          prioridad
        />
        <form className="reserva" onSubmit={enviar} noValidate aria-label="Consultar fechas">
          <Fechas id="portada" consulta={consulta} cambiar={cambiar} />
          <button className="boton" type="submit">
            <FaWhatsapp aria-hidden="true" /> Consultá tu fecha por WhatsApp
          </button>
          <p className="aviso error" role="status">
            {enviado && error}
          </p>
        </form>
      </div>
    </section>
  );
}
