import React from "react";
import { Composition } from "remotion";
import { TsoolPitchVideo } from "./Video";
import timeline from "./data/timeline.json";

export const RemotionRoot: React.FC = () => {
  const fps = timeline.fps;
  const tf = timeline.transitionFrames;
  const sceneSum = timeline.scenes.reduce(
    (sum, s) => sum + Math.round(s.durationSec * fps),
    0
  );
  const transitionOverlap = Math.max(0, timeline.scenes.length - 1) * tf;
  const totalFrames = sceneSum - transitionOverlap;
  const maxFrames = timeline.maxAllowedSec * fps;

  if (totalFrames > maxFrames) {
    throw new Error(
      `La composición dura ${totalFrames} frames (${(totalFrames / fps).toFixed(
        2
      )}s), excediendo el límite de ${timeline.maxAllowedSec}s (${maxFrames} frames).`
    );
  }

  return (
    <Composition
      id="TsoolPitch"
      component={TsoolPitchVideo}
      durationInFrames={totalFrames}
      fps={fps}
      width={timeline.width}
      height={timeline.height}
    />
  );
};
