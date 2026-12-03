#!/usr/bin/env node
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "../..");
const REMOTION_DIR = path.resolve(__dirname, "../remotion");
const TIMELINE_PATH = path.join(REMOTION_DIR, "src/data/timeline.json");
const PROTOTYPE_PATH = path.join(ROOT_DIR, "02_Anexos/E_Prototipo/mockup_navegable/index.html");
const OUT_DIR = path.join(REMOTION_DIR, "public/recordings");
const RAW_DIR = path.join(OUT_DIR, "_raw");

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require(path.join(REMOTION_DIR, "node_modules/playwright-core")));
} catch {
  console.error("No se encontró playwright-core en 03_Video_pitch/remotion/node_modules.");
  console.error("Ejecuta primero: pnpm --dir 03_Video_pitch/remotion install");
  process.exit(1);
}

function findBrowserExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  return candidates.find((p) => fs.existsSync(p));
}

function parseArgs() {
  const args = process.argv.slice(2);
  const onlyArg = args.find((a) => a.startsWith("--only="));
  return {
    only: onlyArg ? onlyArg.split("=")[1] : null,
    dryRun: args.includes("--dry-run"),
  };
}

async function installCursorOverlay(page) {
  await page.addInitScript(() => {
    window.addEventListener("DOMContentLoaded", () => {
      if (document.getElementById("tsool-rec-cursor")) return;
      const style = document.createElement("style");
      style.textContent = `
        #tsool-rec-cursor {
          position: fixed;
          width: 22px;
          height: 22px;
          margin-left: -11px;
          margin-top: -11px;
          border-radius: 50%;
          border: 2.5px solid #1F634D;
          background: rgba(124, 230, 194, 0.28);
          box-shadow: 0 2px 10px rgba(14, 50, 56, 0.28);
          pointer-events: none;
          z-index: 999999;
          transform: translate(-100px, -100px) scale(1);
          transition: transform 0.14s cubic-bezier(0.16, 1, 0.3, 1);
        }
        #tsool-rec-cursor.clicking {
          transform: scale(0.75);
          background: rgba(212, 147, 42, 0.45);
          border-color: #D4932A;
        }
      `;
      document.head.appendChild(style);
      const cursor = document.createElement("div");
      cursor.id = "tsool-rec-cursor";
      document.body.appendChild(cursor);
      window.__moveRecCursor = (x, y) => {
        cursor.style.left = `${x}px`;
        cursor.style.top = `${y}px`;
        cursor.style.transform = "scale(1)";
      };
      window.__clickRecCursor = () => {
        cursor.classList.add("clicking");
        setTimeout(() => cursor.classList.remove("clicking"), 200);
      };
    });
  });
}

async function smoothClick(page, selector, waitAfter = 650) {
  const loc = page.locator(selector).first();
  await loc.scrollIntoViewIfNeeded();
  const box = await loc.boundingBox();
  if (box) {
    const tx = box.x + box.width * 0.5;
    const ty = box.y + box.height * 0.5;
    await page.mouse.move(tx, ty, { steps: 18 });
    await page.evaluate(([x, y]) => {
      window.__moveRecCursor?.(x, y);
      window.__clickRecCursor?.();
    }, [tx, ty]);
  }
  await loc.click();
  await page.waitForTimeout(waitAfter);
}

async function smoothScroll(page, deltaY, steps = 16) {
  const step = deltaY / steps;
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, step);
    await page.waitForTimeout(28);
  }
}

async function runFlow1InicioPerfil(page, targetMs) {
  const start = Date.now();
  await page.waitForTimeout(1000);
  await smoothScroll(page, 280);
  await page.waitForTimeout(800);
  await smoothClick(page, 'button[data-go="perfil"], [onclick*="goScreen(\'perfil\')"]', 800);
  await smoothClick(page, "#profEstado", 300);
  await page.selectOption("#profEstado", "Yucatán");
  await page.waitForTimeout(450);
  await smoothClick(page, '#profileForm button[type="submit"]', 900);
  const remaining = targetMs - (Date.now() - start);
  if (remaining > 0) await page.waitForTimeout(remaining);
}

async function runFlow2Explorador(page, targetMs) {
  const start = Date.now();
  await smoothClick(page, 'button[data-go="becas"], [onclick*="goScreen(\'becas\')"]', 700);
  await smoothClick(page, '.qchip[data-chip="compat"]', 900);
  await smoothScroll(page, 260);
  await page.waitForTimeout(900);
  await smoothClick(page, 'button[popovertarget="adTransparencyPopover"]', 1100);
  const remaining = targetMs - (Date.now() - start);
  if (remaining > 0) await page.waitForTimeout(remaining);
}

async function runFlow3Incompatibilidad(page, targetMs) {
  const start = Date.now();
  await page.evaluate(() => {
    if (typeof goScreen === "function") goScreen("becas", { animate: false });
  });
  await page.waitForTimeout(500);
  await smoothClick(page, "#becasGrid .card button, #becasGrid .btn-primary", 900);
  await smoothScroll(page, 220);
  await page.waitForTimeout(700);
  // Trigger incompatibility modal cleanly between SUBES and SEGEY
  await page.evaluate(() => {
    if (typeof trySaveBeca === "function") {
      trySaveBeca("subes-jef");
      trySaveBeca("yuc-segey");
    }
  });
  await page.waitForTimeout(1400);
  const remaining = targetMs - (Date.now() - start);
  if (remaining > 0) await page.waitForTimeout(remaining);
}

async function runFlow4ChecklistImpacto(page, targetMs) {
  const start = Date.now();
  await page.evaluate(() => {
    if (typeof trySaveBeca === "function") trySaveBeca("subes-jef");
    if (typeof goScreen === "function") goScreen("documentos", { animate: true });
  });
  await page.waitForTimeout(800);
  const boxes = page.locator('#checklistContainer input[type="checkbox"]');
  const count = await boxes.count();
  for (let i = 0; i < Math.min(3, count); i++) {
    await boxes.nth(i).scrollIntoViewIfNeeded();
    await boxes.nth(i).click();
    await page.waitForTimeout(550);
  }
  await page.locator("#impactCard").scrollIntoViewIfNeeded();
  const remaining = targetMs - (Date.now() - start);
  if (remaining > 0) await page.waitForTimeout(remaining);
}

async function runFlow5AlertasCuraduria(page, targetMs) {
  const start = Date.now();
  await page.evaluate(() => {
    if (typeof goScreen === "function") goScreen("alertas", { animate: true });
  });
  await page.waitForTimeout(900);
  await smoothClick(page, '.seg-btn[data-tab="archivo"]', 900);
  await smoothClick(page, '.seg-btn[data-tab="curaduria"]', 1000);
  const remaining = targetMs - (Date.now() - start);
  if (remaining > 0) await page.waitForTimeout(remaining);
}

const FLOW_RUNNERS = {
  flow1_inicio_perfil: runFlow1InicioPerfil,
  flow2_explorador: runFlow2Explorador,
  flow3_incompatibilidad: runFlow3Incompatibilidad,
  flow4_checklist_impacto: runFlow4ChecklistImpacto,
  flow5_alertas_curaduria: runFlow5AlertasCuraduria,
};

function transcodeToMp4(webmPath, mp4Path) {
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      webmPath,
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-r",
      "30",
      "-g",
      "15",
      "-crf",
      "18",
      "-an",
      mp4Path,
    ],
    { stdio: "inherit" }
  );
}

async function recordVariant(browser, protoUrl, flowName, runner, durationMs, variant) {
  const viewport =
    variant === "desktop" ? { width: 1440, height: 900 } : { width: 390, height: 844 };

  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    recordVideo: {
      dir: RAW_DIR,
      size: viewport,
    },
  });
  const page = await context.newPage();
  await installCursorOverlay(page);
  await page.goto(`${protoUrl}?theme=light`, { waitUntil: "networkidle" });
  await page.waitForTimeout(350);

  await runner(page, durationMs);

  const video = page.video();
  await context.close();
  const rawPath = await video.path();
  const outMp4 = path.join(OUT_DIR, `${flowName}_${variant}.mp4`);
  transcodeToMp4(rawPath, outMp4);
  console.log(`✔ Grabado ${path.relative(ROOT_DIR, outMp4)}`);
}

async function main() {
  const { only, dryRun } = parseArgs();
  if (!fs.existsSync(PROTOTYPE_PATH)) {
    throw new Error(`No existe el prototipo: ${PROTOTYPE_PATH}`);
  }
  const timeline = JSON.parse(fs.readFileSync(TIMELINE_PATH, "utf8"));
  const flowCues = timeline.demoFlows || [];
  const flowsToRun = only ? flowCues.filter((f) => f.id === only) : flowCues;

  if (dryRun) {
    console.log("Dry run — flujos configurados:", flowsToRun.map((f) => `${f.id} (${f.durationSec}s)`));
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(RAW_DIR, { recursive: true });

  const executablePath = findBrowserExecutable();
  if (!executablePath) {
    throw new Error("No se encontró Chrome ni Edge instalado en Windows.");
  }

  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ["--disable-gpu-sandbox", "--autoplay-policy=no-user-gesture-required"],
  });

  const protoUrl = pathToFileURL(PROTOTYPE_PATH).href;

  try {
    for (const flow of flowsToRun) {
      const runner = FLOW_RUNNERS[flow.id];
      if (!runner) {
        console.warn(`⚠ Sin runner definido para ${flow.id}, omitido.`);
        continue;
      }
      const durationMs = Math.round((flow.durationSec || 8) * 1000);
      await recordVariant(browser, protoUrl, flow.id, runner, durationMs, "desktop");
      await recordVariant(browser, protoUrl, flow.id, runner, durationMs, "mobile");
    }
  } finally {
    await browser.close();
    fs.rmSync(RAW_DIR, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
