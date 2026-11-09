/**
 * Mux video integration stub — implemented in Phases 3–4.
 * Never expose permanent public video URLs or signing credentials to the browser.
 */
export function isMuxConfigured() {
  return Boolean(process.env.MUX_TOKEN_ID && process.env.MUX_TOKEN_SECRET);
}

export const videoConfig = {
  provider: "mux" as const,
  playbackTokenPath: "/api/video/playback-token",
  speeds: [0.5, 1, 1.25, 1.5, 2] as const,
};
