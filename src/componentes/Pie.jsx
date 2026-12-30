import { CONTACTO } from "../datos/apart";
import Logo from "./Logo";

export default function Pie() {
  return (
    <footer className="pie">
      <div className="ancho">
        <Logo />
        <p className="pie-nombre">Apart Costa Norte</p>
        <p>{CONTACTO.direccion}</p>
        <p className="pie-redes">
          <a href={CONTACTO.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={CONTACTO.facebook} target="_blank" rel="noopener">Facebook</a>
        </p>
      </div>
    </footer>
  );
}
