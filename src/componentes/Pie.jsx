import { CONTACTO } from "../datos/apart";
import Logo from "./Logo";

export default function Pie() {
  return (
    <footer className="pie bloque">
      <div className="ancho">
        <Logo />
        <p className="etiqueta">Federación · Entre Ríos</p>
        <p>{CONTACTO.direccion}</p>
        <p className="pie-redes">
          <a href={CONTACTO.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={CONTACTO.facebook} target="_blank" rel="noopener">Facebook</a>
        </p>
        <p className="pie-srv">
          <a href="https://wearesrv.com" target="_blank" rel="noopener">
            Powered by <strong>SRV</strong>
          </a>
        </p>
      </div>
    </footer>
  );
}
