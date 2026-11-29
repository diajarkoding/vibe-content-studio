import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useVideoConfig,
  type CalculateMetadataFunction,
} from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import type { Caption } from "@remotion/captions";
import type { Episode, Scene, SfxCue } from "./schema/episode";
import { colors } from "./theme/tokens";
import {
  estimateSeconds,
  sceneFile,
  sceneFrames,
  sceneOffsetsFrames,
  totalFrames,
} from "./timing";
import { HookTitle } from "./scenes/HookTitle";
import { FlowDiagram } from "./scenes/FlowDiagram";
import { Analogy } from "./scenes/Analogy";
import { OutroLoop } from "./scenes/OutroLoop";
import { Captions } from "./primitives/Captions";

export type EpisodeProps = {
  /** nama folder di episodes/ */
  dir: string;
  episode: Episode;
  /** detik audio per scene; diisi calculateMetadata */
  durations: number[];
  /** subtitle per kata (captions.json); kosong bila belum dibuat */
  captions: Caption[];
};

const loadCaptions = async (dir: string): Promise<Caption[]> => {
  try {
    const res = await fetch(staticFile(`${dir}/captions.json`));
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? (data as Caption[]) : [];
  } catch {
    return [];
  }
};

/** Timing dari durasi audio. AI tidak pernah menghitung detik. */
export const calculateEpisodeMetadata: CalculateMetadataFunction<EpisodeProps> = async ({
  props,
}) => {
  const durations = await Promise.all(
    props.episode.scenes.map(async (scene, i) => {
      try {
        return await getAudioDurationInSeconds(staticFile(`${props.dir}/vo/${sceneFile(i)}`));
      } catch {
        return estimateSeconds(scene.vo); // VO belum dibuat: taksiran untuk preview
      }
    }),
  );
  const captions = await loadCaptions(props.dir);
  return { durationInFrames: totalFrames(durations), props: { ...props, durations, captions } };
};

const resolveSfxSrc = (dir: string, file: string): string =>
  file.startsWith("_shared/") ? staticFile(file) : staticFile(`${dir}/${file}`);

const SceneSfx: React.FC<{ dir: string; sfx: SfxCue[]; frames: number }> = ({ dir, sfx, frames }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {sfx.map((cue, idx) => {
        const rawFrame =
          cue.atSec !== undefined
            ? Math.round(cue.atSec * fps)
            : Math.round((cue.atRatio ?? 0.1) * frames);
        const from = Math.max(0, Math.min(frames - 1, rawFrame));
        return (
          <Sequence key={idx} from={from}>
            <Audio src={resolveSfxSrc(dir, cue.file)} volume={cue.volume} />
          </Sequence>
        );
      })}
    </>
  );
};

const SceneView: React.FC<{ scene: Scene; frames: number; title: string }> = ({ scene, frames, title }) => {
  const hasCustomSfx = Boolean(scene.sfx && scene.sfx.length > 0);
  switch (scene.type) {
    case "HookTitle":
      return <HookTitle {...scene} frames={frames} hasCustomSfx={hasCustomSfx} />;
    case "FlowDiagram":
      return <FlowDiagram {...scene} frames={frames} hasCustomSfx={hasCustomSfx} />;
    case "Analogy":
      return <Analogy {...scene} frames={frames} hasCustomSfx={hasCustomSfx} />;
    case "OutroLoop":
      return <OutroLoop {...scene} title={title} />;
  }
};

/** Musik latar pelan: fade in/out + ducking otomatis saat VO aktif, naik sedikit di jeda antar-scene. */
const Music: React.FC<{
  src: string;
  baseVolume?: number;
  offsets: number[];
  durations: number[];
}> = ({ src, baseVolume = 0.11, offsets, durations }) => {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <Audio
      src={src}
      volume={(f) => {
        const fade = interpolate(
          f,
          [0, fps, Math.max(fps + 1, durationInFrames - 2 * fps), durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        // Duck saat VO berbicara; sedikit naik pada padding jeda scene
        const voActive = offsets.some((start, idx) => {
          const voEnd = start + Math.round(durations[idx] * fps);
          return f >= start && f <= voEnd;
        });
        const duckFactor = voActive ? 1.0 : 1.35;
        return Math.min(0.35, baseVolume * duckFactor) * fade;
      }}
    />
  );
};

export const EpisodeVideo: React.FC<EpisodeProps> = ({ dir, episode, durations, captions }) => {
  const offsets = sceneOffsetsFrames(durations);
  const musicSrc = episode.music
    ? episode.music.startsWith("_shared/")
      ? staticFile(episode.music)
      : staticFile(`${dir}/${episode.music}`)
    : null;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {episode.scenes.map((scene, i) => {
        const frames = sceneFrames(durations[i]);
        return (
          <Sequence key={i} from={offsets[i]} durationInFrames={frames} name={`${i + 1}. ${scene.type}`}>
            <SceneView scene={scene} frames={frames} title={episode.title} />
            <Audio src={staticFile(`${dir}/vo/${sceneFile(i)}`)} />
            {scene.sfx && scene.sfx.length > 0 && (
              <SceneSfx dir={dir} sfx={scene.sfx} frames={frames} />
            )}
          </Sequence>
        );
      })}
      {musicSrc && (
        <Music
          src={musicSrc}
          baseVolume={episode.musicVolume}
          offsets={offsets}
          durations={durations}
        />
      )}
      {captions.length > 0 && <Captions captions={captions} />}
    </AbsoluteFill>
  );
};
