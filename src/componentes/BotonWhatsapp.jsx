import { FaWhatsapp } from "react-icons/fa6";
import { SALUDO } from "../datos/apart";
import { linkWhatsapp } from "../datos/consulta";

// Flotante, siempre a mano en el celular
export default function BotonWhatsapp() {
  return (
    <a className="flotante" href={linkWhatsapp(SALUDO)} target="_blank" rel="noopener" aria-label="Consultar por WhatsApp">
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
