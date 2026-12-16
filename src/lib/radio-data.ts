export interface NowPlaying {
  title: string;
  artist: string;
  art: string;
  live: boolean;
  streamUrl: string;
  history: Array<{ title: string; artist: string; playedAt: number | null }>;
}

export function parseNowPlaying(value: unknown): NowPlaying {
  const data = value as { song_history?: Array<{ played_at?: number; song?: { title?: string; artist?: string } }>; now_playing?: { song?: { title?: string; artist?: string; art?: string } }; is_online?: boolean; station?: { listen_url?: string } } | null;
  return {
    title: data?.now_playing?.song?.title ?? "",
    artist: data?.now_playing?.song?.artist ?? "",
    art: data?.now_playing?.song?.art ?? "",
    live: data?.is_online === true,
    streamUrl: data?.station?.listen_url ?? "",
    history: (Array.isArray(data?.song_history) ? data.song_history : []).slice(0, 10).flatMap((item) => {
      const title = item?.song?.title ?? "";
      const artist = item?.song?.artist ?? "";
      if (!title && !artist) return [];
      return [{ title, artist, playedAt: typeof item?.played_at === "number" ? item.played_at : null }];
    }),
  };
}

export function publicUrl(value: string) {
  try {
    const base = typeof window === "undefined" ? undefined : window.location.href;
    const url = new URL(value, base);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch { return ""; }
}

export function radioHead(title: string, description: string) {
  return { meta: [
    { title: `${title} · Rádio Satélite Perdido` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} · Rádio Satélite Perdido` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] };
}