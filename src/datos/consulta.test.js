import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { AMBIENTES, DISTANCIAS, ESPACIOS, PASEOS, PERSONAS_MAXIMAS, UNIDADES } from "./apart.js";
import { climatizada, errorDeFechas, hoyISO, linkWhatsapp, mensaje, noches, sirve, sumarDias } from "./consulta.js";

test("noches y suma de días, también al cambiar de mes y de año", () => {
  assert.equal(noches("2026-12-30", "2027-01-02"), 3);
  assert.equal(sumarDias("2027-02-27", 2), "2027-03-01");
  assert.equal(noches("", "2027-01-02"), 0);
});

test("hoy es el día local, aunque sea de noche", () => {
  assert.equal(hoyISO(new Date(2026, 11, 29, 23, 30)), "2026-12-29");
});

test("las fechas se validan", () => {
  const hoy = "2026-12-29";
  assert.equal(errorDeFechas("", "", hoy), "");
  assert.equal(errorDeFechas("2026-12-29", "2026-12-31", hoy), "");
  assert.match(errorDeFechas("2027-01-05", "", hoy), /salida/);
  assert.match(errorDeFechas("", "2027-01-05", hoy), /llegada/);
  assert.match(errorDeFechas("2026-12-28", "2027-01-05", hoy), /pasó/);
  assert.match(errorDeFechas("2027-01-05", "2027-01-06", hoy), /mínima/);
  assert.match(errorDeFechas("2027-01-05", "2027-01-01", hoy), /mínima/);
});

test("siempre hay una unidad para cada cantidad de personas", () => {
  for (let p = 1; p <= PERSONAS_MAXIMAS; p++) assert.ok(UNIDADES.some((u) => sirve(u, p)), `${p} personas`);
  assert.deepEqual(UNIDADES.filter((u) => sirve(u, 6)).map((u) => u.id), ["sextuple"]);
  assert.equal(UNIDADES.filter((u) => sirve(u, 2)).length, 5);
});

test("la piscina está climatizada de mayo a septiembre", () => {
  assert.deepEqual([...Array(12)].map((_, i) => i + 1).filter(climatizada), [5, 6, 7, 8, 9]);
});

test("el mensaje lleva lo elegido y nada más", () => {
  const texto = mensaje({ llegada: "2027-01-05", salida: "2027-01-08", personas: 4, unidad: "sextuple", extras: ["mascota"] });
  assert.match(texto, /del 5\/1\/2027 al 8\/1\/2027 \(3 noches\)/);
  assert.match(texto, /Unidad: Séxtuple/);
  assert.match(texto, /viajar con mascota/);
  assert.doesNotMatch(mensaje({ personas: 2 }), /Fechas|Unidad|interesa/);
  assert.equal(new URL(linkWhatsapp(texto)).searchParams.get("text"), texto);
});

test("todas las fotos y los videos existen", () => {
  const lugares = [...ESPACIOS, ...PASEOS];
  const fotos = ["portada", ...AMBIENTES.flatMap((u) => u.fotos.map((f) => f[0])), ...lugares.flatMap((l) => l.foto ?? [])];
  for (const f of fotos) for (const v of ["", "-chica"]) assert.ok(fs.existsSync(`public/fotos/${f}${v}.webp`), f + v);
  for (const v of lugares.flatMap((l) => l.video ?? [])) for (const e of ["mp4", "webp"]) assert.ok(fs.existsSync(`public/videos/${v}.${e}`), v);
  assert.equal(DISTANCIAS[0].metros, 0);
});

test("son 12 unidades para 44 personas", () => {
  assert.equal(UNIDADES.reduce((n, u) => n + u.cantidad, 0), 12);
  assert.equal(UNIDADES.reduce((n, u) => n + u.cantidad * u.max, 0), 44);
  for (const a of AMBIENTES) assert.ok(!a.unidad || UNIDADES.some((u) => u.id === a.unidad), a.id);
});

test("la web no lleva precios ni lo que el apart pidió no nombrar", () => {
  const textos = fs.readFileSync("src/datos/apart.js", "utf8") + fs.readdirSync("src/componentes").map((f) => fs.readFileSync(`src/componentes/${f}`, "utf8")).join("");
  assert.doesNotMatch(textos, /\$ ?\d|quincho|parrilla|masajeadora|covid/i);
});

test("el color de la barra del navegador es el mismo en los tres lugares", () => {
  const leer = (f) => fs.readFileSync(f, "utf8");
  const [claro, oscuro] = ["claro", "oscuro"].map((m) => leer("src/datos/tema.js").match(new RegExp(`${m}: "(#\\w+)"`))[1]);
  assert.ok(leer("index.html").includes(`"${oscuro}" : "${claro}"`));
  assert.ok(leer("src/estilos/tema.css").includes(`--crema: ${claro}`) && leer("src/estilos/tema.css").includes(`--petroleo: ${oscuro}`));
});
