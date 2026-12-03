import React from "react";
import { Composition } from "remotion";
import { TsoolPitchVideo } from "./Video";
import timeline from "./data/timeline.json";

export const RemotionRoot: React.FC = () => {
  const fps = timeline.fps;
  const totalFrames = Math.round(timeline.totalDurationSec * fps);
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
