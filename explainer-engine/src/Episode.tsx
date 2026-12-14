import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  type CalculateMetadataFunction,
} from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import type { Caption } from "@remotion/captions";
import type { Episode, LayoutProfileId, Scene, SfxCue } from "./schema/episode";
import { colors } from "./theme/tokens";
import { getLayoutProfile, LayoutContext, useLayoutProfile } from "./theme/layoutProfiles";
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
import { FullBleedChrome, Story25DScene, resolveEpisodeMedia } from "./primitives/Story25DScene";
import { Stage } from "./primitives/Stage";
import { BackdropContext } from "./primitives/SundaBackdrop";
import { TalkingHead } from "./primitives/TalkingHead";
import { SafeZoneOverlay } from "./primitives/SafeZoneOverlay";

export type EpisodeProps = {
  /** nama folder di episodes/ */
  dir: string;
  episode: Episode;
  /** detik audio per scene; diisi calculateMetadata */
  durations: number[];
  /** subtitle per kata (captions.json); kosong bila belum dibuat */
  captions: Caption[];
  /** envelope RMS audio 30 fps (vo/amplitude.json); opsional untuk lip-sync nyata */
  amplitudes?: number[];
  /** Override profil layar (mis. via --props saat render --profile atau QC) */
  layoutProfile?: LayoutProfileId;
  /** Tampilkan overlay batas safe zone saat preview/QC still-frame */
  showSafeZone?: boolean;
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

const loadAmplitudes = async (dir: string): Promise<number[]> => {
  try {
    const res = await fetch(staticFile(`${dir}/vo/amplitude.json`));
    if (!res.ok) return [];
    const data = (await res.json()) as { frames?: unknown };
    return Array.isArray(data?.frames) ? (data.frames as number[]) : [];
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
  const [captions, amplitudes] = await Promise.all([
    loadCaptions(props.dir),
    loadAmplitudes(props.dir),
  ]);
  return { durationInFrames: totalFrames(durations), props: { ...props, durations, captions, amplitudes } };
};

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
            <Audio src={resolveEpisodeMedia(dir, cue.file)} volume={cue.volume} />
          </Sequence>
        );
      })}
    </>
  );
};

/** Pemutar klip video animasi full-bleed (9:16/16:9) di dalam Stage dengan scrim caption & overlay CTA opsional. */
const VideoClipScene: React.FC<{ dir: string; scene: Scene; frames: number }> = ({ dir, scene, frames }) => {
  const clips = scene.videoClips ?? [];
  const count = clips.length;
  const perClip = Math.floor(frames / count);
  return (
    <Stage>
      {clips.map((clip, idx) => {
        const from = idx * perClip;
        const dur = idx === count - 1 ? frames - from : perClip;
        return (
          <Sequence key={idx} from={from} durationInFrames={dur}>
            <OffthreadVideo
              src={resolveEpisodeMedia(dir, clip)}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Sequence>
        );
      })}
      <FullBleedChrome scene={scene} />
    </Stage>
  );
};

const SceneView: React.FC<{ dir: string; scene: Scene; frames: number; title: string }> = ({ dir, scene, frames, title }) => {
  if (scene.videoClips && scene.videoClips.length > 0) {
    return <VideoClipScene dir={dir} scene={scene} frames={frames} />;
  }
  if (scene.storySlides && scene.storySlides.length > 0) {
    return <Story25DScene dir={dir} scene={scene} frames={frames} />;
  }
  const hasCustomSfx = Boolean(scene.sfx && scene.sfx.length > 0);
  switch (scene.type) {
    case "HookTitle":
      return <HookTitle {...scene} frames={frames} hasCustomSfx={hasCustomSfx} />;
    case "FlowDiagram":
      return <FlowDiagram {...scene} frames={frames} hasCustomSfx={hasCustomSfx} />;
    case "Analogy":
      return <Analogy {...scene} frames={frames} hasCustomSfx={hasCustomSfx} />;
    case "OutroLoop":
      return <OutroLoop {...scene} title={title} frames={frames} />;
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

/** Orkestrator narator lintas-scene: meluncur mulus tanpa reset & meneruskan amplitude RMS nyata. */
const DynamicNarrator: React.FC<{
  episode: Episode;
  offsets: number[];
  durations: number[];
  captions: Caption[];
  amplitudes?: number[];
  isProfileOverridden?: boolean;
}> = ({ episode, offsets, durations, captions, amplitudes, isProfileOverridden }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const profile = useLayoutProfile();
  const narrator = episode.narrator;
  if (!narrator?.enabled) return null;

  const stageScale = Math.min(width / 1080, height / 1920);
  let activeIdx = 0;
  for (let i = 0; i < offsets.length; i++) {
    if (frame >= offsets[i]) activeIdx = i;
  }
  const currCue = episode.scenes[activeIdx]?.narratorCue;
  if (currCue?.hidden) return null;
  const prevCue = activeIdx > 0 ? episode.scenes[activeIdx - 1]?.narratorCue : currCue;
  const sceneFrame = Math.max(0, frame - offsets[activeIdx]);
  const sceneDurationFrames = sceneFrames(durations[activeIdx] ?? 5);

  return (
    <div
      style={{
        position: "absolute",
        left: (width - 1080 * stageScale) / 2,
        top: (height - 1920 * stageScale) / 2,
        width: 1080,
        height: 1920,
        transformOrigin: "0 0",
        scale: String(stageScale),
        pointerEvents: "none",
      }}
    >
      <TalkingHead
        iket={currCue?.iket ?? narrator.iket}
        restExpression={narrator.restExpression}
        position={currCue?.position ?? "center"}
        prevPosition={prevCue?.moveTo?.position ?? prevCue?.position ?? currCue?.position ?? "center"}
        moveTo={currCue?.moveTo}
        sceneFrame={sceneFrame}
        sceneDurationFrames={sceneDurationFrames}
        angle={currCue?.angle ?? "front"}
        mood={currCue?.mood ?? "curious"}
        eyes={currCue?.eyes}
        glanceWindow={currCue?.glanceWindow}
        bubble={currCue?.bubble}
        bubbleWindow={currCue?.bubbleWindow}
        size={narrator.size}
        x={narrator.x}
        y={isProfileOverridden ? profile.narrator.y : (narrator.y ?? profile.narrator.y)}
        framed={narrator.framed}
        shadow={narrator.shadow}
        captions={captions}
        amplitudes={amplitudes}
      />
    </div>
  );
};

export const EpisodeVideo: React.FC<EpisodeProps> = ({
  dir,
  episode,
  durations,
  captions,
  amplitudes,
  layoutProfile,
  showSafeZone = false,
}) => {
  const activeProfileId = layoutProfile ?? episode.layoutProfile ?? "multi";
  const profile = getLayoutProfile(activeProfileId);
  const isProfileOverridden = Boolean(layoutProfile && layoutProfile !== episode.layoutProfile);
  const offsets = sceneOffsetsFrames(durations);
  const musicSrc = episode.music
    ? episode.music.startsWith("_shared/")
      ? staticFile(episode.music)
      : staticFile(`${dir}/${episode.music}`)
    : null;

  return (
    <LayoutContext.Provider value={profile}>
      <AbsoluteFill style={{ backgroundColor: colors.bg }}>
        {episode.scenes.map((scene, i) => {
          const frames = sceneFrames(durations[i]);
          const bg = scene.background ?? episode.background ?? "dots";
          return (
            <Sequence key={i} from={offsets[i]} durationInFrames={frames} name={`${i + 1}. ${scene.type}`}>
              <BackdropContext.Provider value={bg}>
                <SceneView dir={dir} scene={scene} frames={frames} title={episode.title} />
              </BackdropContext.Provider>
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
        <DynamicNarrator
          episode={episode}
          offsets={offsets}
          durations={durations}
          captions={captions}
          amplitudes={amplitudes}
          isProfileOverridden={isProfileOverridden}
        />
        {captions.length > 0 && <Captions captions={captions} />}
        {showSafeZone && <SafeZoneOverlay />}
      </AbsoluteFill>
    </LayoutContext.Provider>
  );
};
