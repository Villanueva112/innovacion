#!/usr/bin/env node
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const REMOTION_DIR = path.join(ROOT_DIR, "03_Video_pitch", "remotion");
const PROTOTYPE_PATH = path.join(ROOT_DIR, "02_Anexos", "E_Prototipo", "mockup_navegable", "index.html");
const OUT_DIR = path.join(ROOT_DIR, "assets", "imagenes", "presentacion");
const DESKTOP_STAGING_ASSETS = "C:\\Users\\Jaret\\OneDrive\\Escritorio\\tsool_slides_work\\assets";

const require = createRequire(import.meta.url);
const { chromium } = require(path.join(REMOTION_DIR, "node_modules", "playwright-core"));

function findBrowserExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  return candidates.find((p) => fs.existsSync(p));
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(DESKTOP_STAGING_ASSETS, { recursive: true });

  const executablePath = findBrowserExecutable();
  if (!executablePath) {
    throw new Error("No se encontró Chrome ni Edge en el sistema.");
  }

  const browser = await chromium.launch({ executablePath, headless: true });
  const protoUrl = pathToFileURL(PROTOTYPE_PATH).href;

  try {
    // 1. Desktop 2x HiDPI captures (1280x820 @ 2x -> 2560x1640)
    const ctxDesk = await browser.newContext({
      viewport: { width: 1280, height: 820 },
      deviceScaleFactor: 2,
      locale: "es-MX",
    });
    const page = await ctxDesk.newPage();
    await page.goto(protoUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForTimeout(450);

    // Desk 1: Inicio
    await page.screenshot({ path: path.join(OUT_DIR, "desk_inicio.png") });

    // Desk 2: Explorador con filtro compatible activo
    await page.evaluate(() => {
      if (typeof goScreen === "function") goScreen("becas", { animate: false });
      if (typeof setQuickChip === "function") setQuickChip("compat");
    });
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT_DIR, "desk_becas.png") });

    // Desk 3: Modal de incompatibilidad (SUBES vs SEGEY)
    await page.evaluate(() => {
      if (typeof trySaveBeca === "function") {
        trySaveBeca("subes-jef");
        trySaveBeca("yuc-segey");
      }
      document.querySelectorAll(".toast, #toast").forEach((t) => (t.style.display = "none"));
    });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, "desk_incompatibilidad.png") });

    // Desk 4: Documentos (cerrar dialog, marcar 2 checkboxes)
    await page.evaluate(() => {
      document.querySelectorAll("dialog[open]").forEach((d) => d.close());
      if (typeof goScreen === "function") goScreen("documentos", { animate: false });
      document.querySelectorAll(".toast, #toast").forEach((t) => (t.style.display = "none"));
    });
    await page.waitForTimeout(350);
    const boxes = page.locator('#checklistContainer input[type="checkbox"]');
    const boxCount = await boxes.count();
    for (let i = 0; i < Math.min(2, boxCount); i++) {
      const checked = await boxes.nth(i).isChecked();
      if (!checked) await boxes.nth(i).click();
    }
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, "desk_documentos.png") });

    // Desk 5: Alertas y curaduria
    await page.evaluate(() => {
      if (typeof goScreen === "function") goScreen("alertas", { animate: false });
      if (typeof setAlertTab === "function") setAlertTab("calendario");
      document.querySelectorAll(".toast, #toast").forEach((t) => (t.style.display = "none"));
    });
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT_DIR, "desk_alertas.png") });
    await ctxDesk.close();

    // 2. Mobile 2x HiDPI captures (412x892 @ 2x -> 824x1784)
    const ctxMob = await browser.newContext({
      viewport: { width: 412, height: 892 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      locale: "es-MX",
    });
    const mPage = await ctxMob.newPage();
    await mPage.goto(protoUrl, { waitUntil: "networkidle" });
    await mPage.evaluate(() => localStorage.clear());
    await mPage.reload({ waitUntil: "networkidle" });
    await mPage.waitForTimeout(450);

    await mPage.screenshot({ path: path.join(OUT_DIR, "mob_inicio.png") });

    await mPage.evaluate(() => {
      if (typeof goScreen === "function") goScreen("becas", { animate: false });
      if (typeof setQuickChip === "function") setQuickChip("compat");
    });
    await mPage.waitForTimeout(350);
    await mPage.screenshot({ path: path.join(OUT_DIR, "mob_becas.png") });
    await ctxMob.close();

    console.log("Capturas HiDPI generadas en:", OUT_DIR);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
