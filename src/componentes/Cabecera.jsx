import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { SECCIONES } from "../datos/apart";
import BotonTema from "./BotonTema";
import Logo from "./Logo";

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e) => e.key === "Escape" && setAbierto(false);
    addEventListener("keydown", cerrar);
    return () => removeEventListener("keydown", cerrar);
  }, [abierto]);

  return (
    <header className="cabecera">
      <div className="ancho cabecera-fila">
        <a className="marca" href="#contenido" aria-label="Apart Costa Norte, inicio">
          <Logo />
        </a>
        <button className="boton-icono boton-menu" type="button" aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)}>
          {abierto ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
          <span className="oculto">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
        </button>
        <nav id="menu" className={abierto ? "menu abierto" : "menu"} aria-label="Secciones" onClick={(e) => e.target.closest("a") && setAbierto(false)}>
          {SECCIONES.map(([id, nombre]) => (
            <a key={id} href={`#${id}`}>
              {nombre}
            </a>
          ))}
          <a className="boton" href="#consultar">
            Consultar fechas
          </a>
        </nav>
        <BotonTema />
      </div>
    </header>
  );
}
