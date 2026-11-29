import { Episode } from "./schema/episode";
import smoke from "../episodes/_template/episode.json";

/**
 * Registri episode: tambahkan satu baris per episode baru.
 * dir = nama folder di episodes/ ; Composition id = id episode dengan huruf awal kapital.
 */
export const episodes = [
  { dir: "_template", episode: Episode.parse(smoke) },
];

export const compositionId = (id: string): string => id.charAt(0).toUpperCase() + id.slice(1);
