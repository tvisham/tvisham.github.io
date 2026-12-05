import { asset } from "../lib/assets";

export type Song = {
  title: string;
  artist: string;
  /** Bundled image URL from asset(); a labeled placeholder shows until the file is added. */
  albumArt?: string;
  /** Spotify or Apple Music link; the card becomes a link only when this is non-empty. */
  url?: string;
};

export type Currently = {
  song: Song;
  reading: string;
  readingBy?: string;
  watching: string;
  listening: string;
};

export const currently: Currently = {
  song: {
    title: "Dreams",
    artist: "The Cranberries",
    albumArt: asset("album-dreams.jpg"),
    url: "",
  },
  reading: "Making Numbers Count",
  readingBy: "Chip Heath & Karla Starr",
  watching: "The Grand Budapest Hotel",
  listening: "Brooke and Connor Make a Podcast",
};
