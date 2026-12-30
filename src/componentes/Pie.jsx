import { CONTACTO } from "../datos/apart";
import Logo from "./Logo";

export default function Pie() {
  return (
    <footer className="pie bloque">
      <div className="ancho">
        <Logo />
        <p className="etiqueta">Federación · Entre Ríos</p>
        <p className="lema">Descanso, agua y naturaleza a pasos de las termas.</p>
        <p>{CONTACTO.direccion}</p>
        <p className="pie-redes">
          <a href={CONTACTO.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={`mailto:${CONTACTO.email}`}>Correo</a>
        </p>
        <p className="pie-srv">
          <a href="https://wearesrv.com" target="_blank" rel="noopener">
            <img src="/srv-logo-64.png" srcSet="/srv-logo-128.png 2x" alt="" width={22} height={22} loading="lazy" />
            <span>
              Powered by <strong>SRV</strong>
            </span>
          </a>
        </p>
      </div>
    </footer>
  );
}
