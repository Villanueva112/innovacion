#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REMOTION_DIR = path.resolve(__dirname, "../remotion");
const AUDIO_DIR = path.join(REMOTION_DIR, "public/audio");
const PRESENTER_DIR = path.join(REMOTION_DIR, "public/presenter");

function runFfmpeg(args) {
  execFileSync("ffmpeg", args, { stdio: "inherit" });
}

function generateDefaultBgmAndSfx() {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });

  // Warm, minimal ambient pad in Cmaj9 / Am9 (copyright-free procedural synthesis, 185s)
  const bgmPath = path.join(AUDIO_DIR, "bgm.mp3");
  const padExpr = [
    "0.16*sin(2*PI*130.81*t)",
    "0.11*sin(2*PI*196.00*t)",
    "0.09*sin(2*PI*246.94*t)",
    "0.07*sin(2*PI*293.66*t)",
    "0.05*sin(2*PI*329.63*t)*(0.6+0.4*sin(2*PI*0.18*t))",
  ].join("+");

  runFfmpeg([
    "-y",
    "-f",
    "lavfi",
    "-i",
    `aevalsrc=${padExpr}:s=44100:d=185`,
    "-af",
    "lowpass=f=680,chorus=0.5:0.7:45:0.3:0.25:2,afade=t=in:st=0:d=1.8,afade=t=out:st=181:d=4,volume=0.55",
    "-c:a",
    "libmp3lame",
    "-b:a",
    "192k",
    bgmPath,
  ]);

  // Subtle transition whoosh
  runFfmpeg([
    "-y",
    "-f",
    "lavfi",
    "-i",
    "anoisesrc=color=pink:sample_rate=44100:duration=0.45",
    "-af",
    "bandpass=f=420:w=260,afade=t=in:st=0:d=0.14,afade=t=out:st=0.20:d=0.25,volume=0.35",
    path.join(AUDIO_DIR, "sfx_transition.wav"),
  ]);

  // Soft UI click
  runFfmpeg([
    "-y",
    "-f",
    "lavfi",
    "-i",
    "aevalsrc=0.45*sin(2*PI*920*t)*exp(-48*t)+0.25*sin(2*PI*1480*t)*exp(-70*t):s=44100:d=0.12",
    path.join(AUDIO_DIR, "sfx_click.wav"),
  ]);

  // Subtle jade reveal chime (for Caliza brand transition & outro)
  runFfmpeg([
    "-y",
    "-f",
    "lavfi",
    "-i",
    "aevalsrc=0.32*sin(2*PI*523.25*t)*exp(-3.2*t)+0.22*sin(2*PI*783.99*t)*exp(-3.5*t):s=44100:d=0.95",
    path.join(AUDIO_DIR, "sfx_chime.wav"),
  ]);

  console.log("✔ Audio base libre de derechos generado en:", AUDIO_DIR);
}

function processPresenterVideo(inputPath) {
  if (!fs.existsSync(inputPath)) {
    throw new Error(`No se encontró el archivo del presentador: ${inputPath}`);
  }
  fs.mkdirSync(PRESENTER_DIR, { recursive: true });

  const cleanVideoPath = path.join(PRESENTER_DIR, "presentador_clean.mp4");
  const cleanAudioPath = path.join(PRESENTER_DIR, "presentador_audio.wav");

  // Clean voice + normalize to -16 LUFS and encode video intra-friendly 30fps
  runFfmpeg([
    "-y",
    "-i",
    inputPath,
    "-vf",
    "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30",
    "-af",
    "highpass=f=80,afftdn=nf=-24,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-1.5:LRA=11",
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-g",
    "15",
    "-crf",
    "17",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    cleanVideoPath,
  ]);

  runFfmpeg(["-y", "-i", cleanVideoPath, "-vn", "-acodec", "pcm_s16le", "-ar", "44100", cleanAudioPath]);

  const probe = execFileSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration,size:stream=codec_name,width,height,r_frame_rate",
      "-of",
      "json",
      cleanVideoPath,
    ],
    { encoding: "utf8" }
  );

  console.log("✔ Presentador procesado:");
  console.log(probe);
}

const args = process.argv.slice(2);
if (args.includes("--generate-defaults")) {
  generateDefaultBgmAndSfx();
} else {
  const idx = args.indexOf("--process-presenter");
  if (idx !== -1 && args[idx + 1]) {
    processPresenterVideo(path.resolve(args[idx + 1]));
  } else {
    console.log("Uso:");
    console.log("  node 03_Video_pitch/scripts/preparar_audio.mjs --generate-defaults");
    console.log("  node 03_Video_pitch/scripts/preparar_audio.mjs --process-presenter 03_Video_pitch/tomas/presentador.mp4");
  }
}
