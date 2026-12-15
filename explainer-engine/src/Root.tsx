import React from "react";
import { Composition, Still } from "remotion";
import { EpisodeVideo, calculateEpisodeMetadata, type EpisodeProps } from "./Episode";
import { BentoPreview } from "./primitives/BentoPreview";
import { ProceduralKeyframeStill } from "./primitives/ProceduralKeyframes";
import { compositionId, episodes } from "./episodes";
import { estimateSeconds, totalFrames } from "./timing";
import { video } from "./theme/tokens";

/** 1 Composition 9:16 per episode + varian 16:9 (kompilasi YouTube). */
export const Root: React.FC = () => (
  <>
    {episodes.map(({ dir, episode }) => {
      const durations = episode.scenes.map((s) => estimateSeconds(s.vo));
      const defaultProps: EpisodeProps = { dir, episode, durations, captions: [] };
      const common = {
        component: EpisodeVideo,
        fps: video.fps,
        durationInFrames: totalFrames(durations),
        defaultProps,
        calculateMetadata: calculateEpisodeMetadata,
      };
      const id = compositionId(episode.id);
      return (
        <React.Fragment key={episode.id}>
          <Composition id={id} {...video.portrait} {...common} />
          <Composition id={`${id}-16x9`} {...video.landscape} {...common} />
        </React.Fragment>
      );
    })}
    <Still
      id="ProceduralKeyframe"
      component={ProceduralKeyframeStill}
      width={video.portrait.width}
      height={video.portrait.height}
      defaultProps={{ id: "ep01-bak-mandi" as const }}
    />
    <Composition
      id="BentoPreview"
      component={BentoPreview}
      durationInFrames={90}
      fps={video.fps}
      width={video.portrait.width}
      height={video.portrait.height}
      defaultProps={{ variant: "koreksi-data" as const, showSafeZone: false }}
    />
  </>
);
