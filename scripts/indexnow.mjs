// Avisa a Bing (y a los demás buscadores de IndexNow) de que han cambiado
// unas páginas de beloq.es, para que las vuelvan a leer antes.
//
// Uso, después de publicar un cambio de contenido y solo con lo que ha cambiado:
//   npm run indexnow -- /contacto /legal/cookies
//   npm run indexnow -- https://www.beloq.es/informes-movilidad/empresas
//
// No va en el build de Vercel a propósito: se ejecuta a mano.
// La clave se publica en public/<clave>.txt (la clave como único contenido);
// IndexNow la lee de ahí para comprobar que el aviso viene de beloq.es.
import { readFileSync } from "node:fs";

const HOST = "www.beloq.es";
const CLAVE = "31b7121348c44e723e1ca74cad2c0fa0";
const UBICACION_CLAVE = `https://${HOST}/${CLAVE}.txt`;
const SERVICIO = "https://api.indexnow.org/indexnow";

const fichero = new URL(`../public/${CLAVE}.txt`, import.meta.url);
if (readFileSync(fichero, "utf8").trim() !== CLAVE) {
  console.error(`public/${CLAVE}.txt no contiene la clave.`);
  process.exit(1);
}

const entradas = process.argv.slice(2);
if (entradas.length === 0) {
  console.error("Indica una o varias direcciones de beloq.es, p. ej.: npm run indexnow -- /contacto /3d");
  process.exit(1);
}

// Admite rutas (/contacto) o direcciones completas de beloq.es; todo acaba en www.
const urlList = [];
for (const e of entradas) {
  let url;
  try {
    url = new URL(e, `https://${HOST}`);
  } catch {
    console.error(`No es una dirección válida: ${e}`);
    process.exit(1);
  }
  if (url.hostname === "beloq.es") url.hostname = HOST;
  if (url.hostname !== HOST || url.protocol !== "https:") {
    console.error(`Solo direcciones de https://${HOST}: ${e}`);
    process.exit(1);
  }
  url.hash = "";
  if (!urlList.includes(url.href)) urlList.push(url.href);
}

const respuesta = await fetch(SERVICIO, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: CLAVE, keyLocation: UBICACION_CLAVE, urlList }),
});
const texto = await respuesta.text();

console.log(urlList.join("\n"));
console.log(`IndexNow: ${respuesta.status} ${respuesta.statusText}${texto ? ` · ${texto}` : ""}`);
// 200 = recibido; 202 = recibido, la clave se está comprobando todavía.
process.exit(respuesta.status === 200 || respuesta.status === 202 ? 0 : 1);
