// Cuentas de la consulta: fechas, unidades que sirven y mensaje de WhatsApp. Las fechas van como "AAAA-MM-DD".
import { CONTACTO, MESES_CLIMATIZADA, NOCHES_MINIMAS, OPCIONALES, SALUDO, UNIDADES } from "./apart.js";

const DIA = 86400000;
const aUTC = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));

export const sumarDias = (iso, dias) => new Date(aUTC(iso) + dias * DIA).toISOString().slice(0, 10);

// El día de hoy según el reloj de quien mira la web (toISOString daría el día siguiente a la noche)
export function hoyISO(fecha = new Date()) {
  const dos = (n) => String(n).padStart(2, "0");
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;
}

export const noches = (llegada, salida) => (llegada && salida ? Math.round((aUTC(salida) - aUTC(llegada)) / DIA) : 0);

export const fechaCorta = (iso) => `${+iso.slice(8, 10)}/${+iso.slice(5, 7)}/${iso.slice(0, 4)}`;

// Texto del problema, o "" si las fechas sirven. Sin fechas también se puede consultar.
export function errorDeFechas(llegada, salida, hoy = hoyISO()) {
  if (!llegada && !salida) return "";
  if (!llegada) return "Falta la fecha de llegada.";
  if (!salida) return "Falta la fecha de salida.";
  if (llegada < hoy) return "La llegada ya pasó. Elegí otra fecha.";
  if (noches(llegada, salida) < NOCHES_MINIMAS) return `La estadía mínima es de ${NOCHES_MINIMAS} noches.`;
  return "";
}

export const sirve = (unidad, personas) => personas <= unidad.max;

export const climatizada = (mes) => MESES_CLIMATIZADA.includes(mes);

export function mensaje({ llegada, salida, personas, unidad, extras = [] }) {
  const lineas = [`${SALUDO}.`];
  if (llegada && salida) lineas.push(`Fechas: del ${fechaCorta(llegada)} al ${fechaCorta(salida)} (${noches(llegada, salida)} noches)`);
  lineas.push(`Personas: ${personas}`);
  const elegida = UNIDADES.find((u) => u.id === unidad);
  if (elegida) lineas.push(`Unidad: ${elegida.nombre}`);
  const opcionales = OPCIONALES.filter((o) => extras.includes(o.id)).map((o) => o.nombre.toLowerCase());
  if (opcionales.length) lineas.push(`También me interesa: ${opcionales.join(", ")}`);
  return lineas.join("\n");
}

export const linkWhatsapp = (texto) => `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`;

// En el celular se abre en el lugar: el navegador de Instagram y el de Facebook pueden bloquear las ventanas nuevas
export function abrirWhatsapp(consulta) {
  const link = linkWhatsapp(mensaje(consulta));
  if (matchMedia("(pointer: coarse)").matches) window.location.href = link;
  else window.open(link, "_blank", "noopener");
}
