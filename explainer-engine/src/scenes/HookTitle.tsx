import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { Backdrop, Stage } from "../primitives/Stage";
import { Headline } from "../primitives/Headline";
import { Warung } from "../primitives/Warung";
import type { Scene } from "../schema/episode";

type P = Extract<Scene, { type: "HookTitle" }> & { frames: number };

/** Frame pertama sudah bergerak: benda akrab di tengah + teks hook besar (terbaca tanpa suara). */
export const HookTitle: React.FC<P> = ({ onScreen, visual, frames }) => (
  <Stage fadeIn={1}>
    <Backdrop />
    <Headline text={onScreen} top={200} size={96} />
    {visual.object === "warung" ? <Warung frames={frames} /> : null}
    <Sequence from={64}>
      <Audio src={staticFile("_shared/sfx/ping.wav")} volume={0.55} />
    </Sequence>
  </Stage>
);
