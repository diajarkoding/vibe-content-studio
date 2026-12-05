import { Episode } from "./schema/episode";
import smoke from "../episodes/_template/episode.json";
import pilotRecentApps from "../episodes/pilot-recent-apps/episode.json";

/**
 * Registri episode: tambahkan satu baris per episode baru.
 * dir = nama folder di episodes/ ; Composition id = id episode dengan huruf awal kapital.
 */
export const episodes = [
  { dir: "_template", episode: Episode.parse(smoke) },
  { dir: "pilot-recent-apps", episode: Episode.parse(pilotRecentApps) },
];

export const compositionId = (id: string): string => id.charAt(0).toUpperCase() + id.slice(1);
