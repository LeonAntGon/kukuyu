// Convierte scripts/og.html en public/og.jpg con Chrome. Uso: npm run og
import { execFileSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const tmp = await mkdtemp(path.join(tmpdir(), "og-"));
const png = path.join(tmp, "og.png");
// Al doble de tamaño y en una ventana más alta: después se recorta y se reduce.
execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=2",
  `--user-data-dir=${path.join(tmp, "perfil")}`, "--window-size=1300,800", "--virtual-time-budget=8000",
  `--screenshot=${png}`, pathToFileURL("scripts/og.html").href,
], { stdio: "ignore", timeout: 90_000 });
const recorte = await sharp(png).extract({ left: 0, top: 0, width: 2400, height: 1260 }).toBuffer();
await sharp(recorte).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile("public/og.jpg");
await rm(tmp, { recursive: true, force: true, maxRetries: 5 }).catch(() => {});
