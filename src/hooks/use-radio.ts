import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { radioConfig } from "@/lib/radio-config";
import { parseNowPlaying, publicUrl } from "@/lib/radio-data";

export type PlaybackState = "paused" | "loading" | "playing" | "error";

export function useRadio() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<PlaybackState>("paused");
  const [volume, setVolume] = useState(0.75);
  const [message, setMessage] = useState("");
  const nowPlaying = useQuery({
    queryKey: ["now-playing", radioConfig.nowPlayingUrl],
    enabled: Boolean(publicUrl(radioConfig.nowPlayingUrl)),
    queryFn: async ({ signal }) => {
      const response = await fetch(radioConfig.nowPlayingUrl, { signal });
      if (!response.ok) throw new Error("Informações indisponíveis");
      return parseNowPlaying(await response.json());
    },
    refetchInterval: 15000,
    retry: 1,
    staleTime: 10000,
  });
  const streamUrl = publicUrl(radioConfig.streamUrl || nowPlaying.data?.streamUrl || "");

  useEffect(() => {
    const element = new Audio();
    element.preload = "none";
    audio.current = element;
    const playing = () => { setState("playing"); setMessage(""); };
    const waiting = () => setState("loading");
    const paused = () => setState("paused");
    const failed = () => { setState("error"); setMessage("Não foi possível conectar. Tente novamente."); };
    element.addEventListener("playing", playing);
    element.addEventListener("waiting", waiting);
    element.addEventListener("pause", paused);
    element.addEventListener("error", failed);
    element.addEventListener("ended", paused);
    return () => {
      element.removeEventListener("playing", playing);
      element.removeEventListener("waiting", waiting);
      element.removeEventListener("pause", paused);
      element.removeEventListener("error", failed);
      element.removeEventListener("ended", paused);
      element.pause(); element.removeAttribute("src"); element.load();
      audio.current = null;
    };
  }, []);
  useEffect(() => { if (audio.current) audio.current.volume = volume; }, [volume]);

  async function toggle() {
    const element = audio.current;
    if (!element) return;
    if (state === "playing" || state === "loading") {
      element.pause(); setState("paused"); return;
    }
    if (!streamUrl) {
      setState("error"); setMessage("O endereço da transmissão ainda não foi configurado."); return;
    }
    setMessage(""); setState("loading");
    if (element.src !== streamUrl || state === "error") { element.src = streamUrl; element.load(); }
    try { await element.play(); }
    catch (error) {
      // Uma pausa do usuário pode interromper play(); não é falha de conexão.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setState("error"); setMessage("Não foi possível conectar. Tente novamente.");
    }
  }
  return { state, volume, setVolume, message, toggle, nowPlaying, streamUrl };
}