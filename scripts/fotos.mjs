// Convierte las fotos de ../info/fotos a WebP en varios tamaños. Nunca agranda ni retoca.
import sharp from "sharp";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ORIGEN = path.resolve("../info/fotos");
const SALIDA = path.resolve("public/fotos");
await mkdir(SALIDA, { recursive: true });
const datos = {};
for (const carpeta of await readdir(ORIGEN)) {
  for (const archivo of await readdir(path.join(ORIGEN, carpeta))) {
    const nombre = path.parse(archivo).name;
    const base = sharp(path.join(ORIGEN, carpeta, archivo)).rotate();
    const { width, height } = await base.metadata();
    const anchos = [...new Set([400, 720, 1080, 1440].filter((w) => w < width).concat(width))];
    await Promise.all(anchos.map((w) =>
      base.clone().resize(w).webp({ quality: 76 }).toFile(path.join(SALIDA, `${nombre}-${w}.webp`))));
    datos[nombre] = { w: width, h: height, anchos };
  }
}
await writeFile("src/data/fotos.json", JSON.stringify(datos, null, 1));
await sharp(path.join(ORIGEN, "exterior/pergola-01.jpg"))
  .extract({ left: 0, top: 225, width: 1080, height: 567 })
  .jpeg({ quality: 80 }).toFile("public/compartir.jpg");
console.log(Object.keys(datos).length, "fotos listas");
