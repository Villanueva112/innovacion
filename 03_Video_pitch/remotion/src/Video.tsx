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
  const totalFrames = Math.round(timeline.totalDurationSec * fps);
  const starts = timeline.scenes.map((s) => Math.round(s.startSec * fps));
  const seqDurations = timeline.scenes.map((_, i) =>
    i < timeline.scenes.length - 1 ? starts[i + 1] - starts[i] + tf : totalFrames - starts[i]
  );

  // Determine current active chromatic theme for SubtitleBar
  const sec = frame / fps;
  let activeTheme: TsoolThemeMode = "abisal";
  const calizaStartSec = timeline.scenes[2].startSec;
  const abisalReturnSec = timeline.scenes[4].startSec;
  if (sec >= calizaStartSec && sec < abisalReturnSec) {
    activeTheme = "caliza";
  }

  // Smooth music ducking under real speech + gentle rise on transitions & final outro
  const outroStartSec = timeline.scenes[5].startSec;
  const speechEndSec = timeline.speechEndSec || 171.25;
  const bgmVolume = (f: number) => {
    const s = f / fps;
    if (s < 0.8) return interpolate(s, [0, 0.8], [0.22, 0.10], { extrapolateRight: "clamp" });
    if (s >= calizaStartSec - 0.5 && s <= calizaStartSec + 1.0) return 0.18;
    if (s >= speechEndSec) {
      if (s > timeline.totalDurationSec - 1.5) {
        return interpolate(s, [timeline.totalDurationSec - 1.5, timeline.totalDurationSec], [0.30, 0.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      return interpolate(s, [speechEndSec, speechEndSec + 0.8], [0.11, 0.30], {
        extrapolateRight: "clamp",
      });
    }
    return timeline.hasPresenterVideo ? 0.10 : 0.15;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#07171B" }}>
      {/* Master presenter audio once at root level -> 0ms drift across scene transitions */}
      {timeline.hasPresenterVideo && (
        <Sequence from={0} durationInFrames={Math.round(speechEndSec * fps)}>
          <Audio src={staticFile(timeline.presenterAudioSrc)} volume={1.0} />
        </Sequence>
      )}

      {/* Background music with automated ducking */}
      <Audio src={staticFile(timeline.bgmSrc)} volume={bgmVolume} />

      {/* Subtle transition & reveal SFX */}
      {starts.slice(1).map((st, idx) => (
        <Sequence key={`sfx-t-${idx}`} from={Math.max(0, st - 4)} durationInFrames={30}>
          <Audio
            src={staticFile(idx === 1 || idx === 4 ? "audio/sfx_chime.wav" : "audio/sfx_transition.wav")}
            volume={idx === 1 || idx === 4 ? 0.22 : 0.16}
          />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurations[0]}>
          <Scene01Hook startFromFrame={starts[0]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurations[1]}>
          <Scene02ProblemODS startFromFrame={starts[1]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurations[2]}>
          <Scene03SolutionFlows startFromFrame={starts[2]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurations[3]}>
          <Scene04ImpactBusiness startFromFrame={starts[3]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurations[4]}>
          <Scene05TeamVision startFromFrame={starts[4]} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: tf })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurations[5]}>
          <Scene06Outro startFromFrame={starts[5]} outroSpeechEndLocal={Math.round((speechEndSec - outroStartSec) * fps)} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SubtitleBar activeTheme={activeTheme} />
    </AbsoluteFill>
  );
};
