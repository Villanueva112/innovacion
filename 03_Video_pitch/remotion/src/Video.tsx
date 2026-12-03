import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { loadTsoolFonts } from "./design/fonts";
import { SubtitleBar } from "./components/SubtitleBar";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02ProblemODS } from "./scenes/Scene02ProblemODS";
import { Scene03SolutionFlows } from "./scenes/Scene03SolutionFlows";
import { Scene04ImpactBusiness } from "./scenes/Scene04ImpactBusiness";
import { Scene05TeamVision } from "./scenes/Scene05TeamVision";
import { Scene06Outro } from "./scenes/Scene06Outro";
import { TsoolThemeMode } from "./design/tokens";
import timeline from "./data/timeline.json";

export const TsoolPitchVideo: React.FC = () => {
  loadTsoolFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tf = timeline.transitionFrames;
  const durations = timeline.scenes.map((s) => Math.round(s.durationSec * fps));

  // Compute exact global start frame of each scene after accounting for TransitionSeries overlaps
  const starts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < durations.length; i++) {
    starts.push(cursor);
    cursor += durations[i] - (i < durations.length - 1 ? tf : 0);
  }

  // Determine current active chromatic theme for SubtitleBar
  const sec = frame / fps;
  let activeTheme: TsoolThemeMode = "abisal";
  const calizaStartSec = starts[2] / fps;
  const abisalReturnSec = starts[4] / fps;
  if (sec >= calizaStartSec && sec < abisalReturnSec) {
    activeTheme = "caliza";
  }

  // Smooth music ducking: higher during 1.5s hook intro, Abisal->Caliza transition, and Outro brand reveal
  const bgmVolume = (f: number) => {
    const s = f / fps;
    if (s < 1.2) return interpolate(s, [0, 1.2], [0.28, 0.14], { extrapolateRight: "clamp" });
    if (s >= calizaStartSec - 0.6 && s <= calizaStartSec + 1.2) return 0.24;
    if (s >= starts[5] / fps + 2.2) return interpolate(s, [starts[5] / fps + 2.2, starts[5] / fps + 6.5], [0.16, 0.34], { extrapolateRight: "clamp" });
    return timeline.hasPresenterVideo ? 0.11 : 0.16;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#07171B" }}>
      {/* Background music with automated ducking */}
      <Audio src={staticFile(timeline.bgmSrc)} volume={bgmVolume} />

      {/* Subtle transition & reveal SFX */}
      {starts.slice(1).map((st, idx) => (
        <Sequence key={`sfx-t-${idx}`} from={Math.max(0, st - 4)} durationInFrames={30}>
          <Audio
            src={staticFile(idx === 1 || idx === 4 ? "audio/sfx_chime.wav" : "audio/sfx_transition.wav")}
            volume={idx === 1 || idx === 4 ? 0.22 : 0.18}
          />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durations[0]}>
          <Scene01Hook startFromFrame={starts[0]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={durations[1]}>
          <Scene02ProblemODS startFromFrame={starts[1]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={durations[2]}>
          <Scene03SolutionFlows startFromFrame={starts[2]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={durations[3]}>
          <Scene04ImpactBusiness startFromFrame={starts[3]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={durations[4]}>
          <Scene05TeamVision startFromFrame={starts[4]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={durations[5]}>
          <Scene06Outro startFromFrame={starts[5]} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SubtitleBar activeTheme={activeTheme} />
    </AbsoluteFill>
  );
};
