import { useEffect, useState } from "react";
import { LuMoon, LuSun } from "react-icons/lu";
import { aplicarTema, recordarTema, temaActual, temaElegido } from "../datos/tema";

export default function BotonTema() {
  const [tema, setTema] = useState(temaActual);
  const otro = tema === "oscuro" ? "claro" : "oscuro";

  useEffect(() => aplicarTema(tema), [tema]);

  // Mientras no se elija uno, sigue al dispositivo (por ejemplo, si pasa a oscuro a la noche)
  useEffect(() => {
    const dispositivo = matchMedia("(prefers-color-scheme: dark)");
    const seguir = (e) => !temaElegido() && setTema(e.matches ? "oscuro" : "claro");
    dispositivo.addEventListener("change", seguir);
    return () => dispositivo.removeEventListener("change", seguir);
  }, []);

  const cambiar = () => {
    recordarTema(otro);
    setTema(otro);
  };

  return (
    <button className="boton-icono boton-tema" type="button" onClick={cambiar} aria-label={`Usar modo ${otro}`} title={`Modo ${otro}`}>
      {tema === "oscuro" ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
    </button>
  );
}
