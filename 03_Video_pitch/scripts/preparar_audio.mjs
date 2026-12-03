#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REMOTION_DIR = path.resolve(__dirname, "../remotion");
const AUDIO_DIR = path.join(REMOTION_DIR, "public/audio");
const PRESENTER_DIR = path.join(REMOTION_DIR, "public/presenter");

// Exact 10 cut segments from audited 204.05s raw recording -> ~171.25s continuous speech
const CUT_SEGMENTS = [
  [6.05, 25.15],
  [28.35, 46.38],
  [47.08, 65.45],
  [68.00, 77.20],
  [79.25, 119.25],
  [120.55, 125.65],
  [128.45, 171.50],
  [173.35, 178.35],
  [180.45, 186.35],
  [193.80, 201.30],
];

function runFfmpeg(args) {
  execFileSync("ffmpeg", args, { stdio: "inherit" });
}

function generateDefaultBgmAndSfx() {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });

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

  runFfmpeg([
    "-y",
    "-f",
    "lavfi",
    "-i",
    "aevalsrc=0.45*sin(2*PI*920*t)*exp(-48*t)+0.25*sin(2*PI*1480*t)*exp(-70*t):s=44100:d=0.12",
    path.join(AUDIO_DIR, "sfx_click.wav"),
  ]);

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

function processPresenterVideo(inputPath, cutPauses = false) {
  if (!fs.existsSync(inputPath)) {
    throw new Error(`No se encontró el archivo del presentador: ${inputPath}`);
  }
  fs.mkdirSync(PRESENTER_DIR, { recursive: true });

  const cleanVideoPath = path.join(PRESENTER_DIR, "presentador_clean.mp4");
  const cleanAudioPath = path.join(PRESENTER_DIR, "presentador_audio.wav");

  if (cutPauses) {
    const filterParts = [];
    const concatInputs = [];
    CUT_SEGMENTS.forEach(([start, end], i) => {
      filterParts.push(
        `[0:v]trim=start=${start}:end=${end},setpts=PTS-STARTPTS[v${i}]`,
        `[0:a]atrim=start=${start}:end=${end},asetpts=PTS-STARTPTS[a${i}]`
      );
      concatInputs.push(`[v${i}][a${i}]`);
    });

    const n = CUT_SEGMENTS.length;
    filterParts.push(
      `${concatInputs.join("")}concat=n=${n}:v=1:a=1[vc][ac]`,
      `[vc]fps=30,scale=1920:1080:flags=lanczos[vout]`,
      `[ac]highpass=f=80,afftdn=nf=-24,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,alimiter=limit=-1.5dB,loudnorm=I=-16:TP=-1.5:LRA=11[aout]`
    );

    runFfmpeg([
      "-y",
      "-i",
      inputPath,
      "-filter_complex",
      filterParts.join(";"),
      "-map",
      "[vout]",
      "-map",
      "[aout]",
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
  } else {
    runFfmpeg([
      "-y",
      "-i",
      inputPath,
      "-vf",
      "fps=30,scale=1920:1080:flags=lanczos",
      "-af",
      "highpass=f=80,afftdn=nf=-24,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,alimiter=limit=-1.5dB,loudnorm=I=-16:TP=-1.5:LRA=11",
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
  }

  runFfmpeg([
    "-y",
    "-i",
    cleanVideoPath,
    "-vn",
    "-acodec",
    "pcm_s16le",
    "-ar",
    "44100",
    cleanAudioPath,
  ]);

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
  const cutIdx = args.indexOf("--cut-and-process");
  const procIdx = args.indexOf("--process-presenter");
  if (cutIdx !== -1 && args[cutIdx + 1]) {
    processPresenterVideo(path.resolve(args[cutIdx + 1]), true);
  } else if (procIdx !== -1 && args[procIdx + 1]) {
    processPresenterVideo(path.resolve(args[procIdx + 1]), false);
  } else {
    console.log("Uso:");
    console.log("  node 03_Video_pitch/scripts/preparar_audio.mjs --generate-defaults");
    console.log("  node 03_Video_pitch/scripts/preparar_audio.mjs --cut-and-process 03_Video_pitch/tomas/presentador.mp4");
  }
}
