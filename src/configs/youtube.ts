import { guides } from "./guides";

export const YOUTUBE_HANDLE = "@vicblvd";
export const YOUTUBE_URL = `https://www.youtube.com/${YOUTUBE_HANDLE}`;
// Opens YouTube's "Subscribe to this channel?" prompt for signed-in viewers.
export const YOUTUBE_SUBSCRIBE_URL = `${YOUTUBE_URL}?sub_confirmation=1`;

// The home page "watch it / read it" pair: the newest guide that has a video.
// Publishing a new guide JSON with a `video` updates it automatically.
export const featuredGuide = guides.find((g) => g.video);
