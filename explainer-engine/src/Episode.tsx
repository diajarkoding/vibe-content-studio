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
import type { Episode, Scene } from "./schema/episode";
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

const SceneView: React.FC<{ scene: Scene; frames: number; title: string }> = ({ scene, frames, title }) => {
  switch (scene.type) {
    case "HookTitle":
      return <HookTitle {...scene} frames={frames} />;
    case "FlowDiagram":
      return <FlowDiagram {...scene} frames={frames} />;
    case "Analogy":
      return <Analogy {...scene} frames={frames} />;
    case "OutroLoop":
      return <OutroLoop {...scene} title={title} />;
  }
};

/** Musik latar pelan: fade in/out, jauh di bawah VO. */
const Music: React.FC<{ src: string }> = ({ src }) => {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <Audio
      src={src}
      volume={(f) =>
        0.11 *
        interpolate(f, [0, fps, durationInFrames - 2 * fps, durationInFrames], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
};

export const EpisodeVideo: React.FC<EpisodeProps> = ({ dir, episode, durations, captions }) => {
  const offsets = sceneOffsetsFrames(durations);
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {episode.scenes.map((scene, i) => {
        const frames = sceneFrames(durations[i]);
        return (
          <Sequence key={i} from={offsets[i]} durationInFrames={frames} name={`${i + 1}. ${scene.type}`}>
            <SceneView scene={scene} frames={frames} title={episode.title} />
            <Audio src={staticFile(`${dir}/vo/${sceneFile(i)}`)} />
          </Sequence>
        );
      })}
      {episode.music && <Music src={staticFile(`${dir}/${episode.music}`)} />}
      {captions.length > 0 && <Captions captions={captions} />}
    </AbsoluteFill>
  );
};
