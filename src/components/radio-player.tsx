import { Pause, Play, LoaderCircle, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRadioPlayer } from "./radio-context";

export function RadioPlayer({ compact = false }: { compact?: boolean }) {
  const { state, toggle, volume, setVolume, message, nowPlaying } = useRadioPlayer();
  const playing = state === "playing";
  const loading = state === "loading";
  const label = loading ? "Cancelar conexão" : playing ? "Pausar transmissão" : state === "error" ? "Tentar novamente" : "Ouvir ao vivo";
  const song = nowPlaying.data;
  const status = state === "error" || nowPlaying.isError || (song && !song.live) ? { key: "off", label: "Indisponível" }
    : playing ? { key: "live", label: "Ao vivo · conectado" }
    : loading ? { key: "wait", label: "Conectando…" }
    : { key: "ready", label: song?.live ? "Ao vivo · pronto para ouvir" : "Aguardando sinal" };
  return <section className={compact ? "radio-player compact-player" : "radio-player"} aria-label="Player da rádio">
    {!compact && <>
      <p className={`status-badge status-${status.key}`}><span className="signal-dot" />{status.label}</p>
      <p className="on-air-label">{playing ? "Tocando agora" : "No ar na rádio"}</p>
      <div className="track-details">
        <div><h1>{song?.title || "Rádio Satélite Perdido"}</h1><p className="track-artist">{song?.artist || "Uma transmissão à deriva"}</p></div>
      </div>
    </>}
    <div className="play-row">
      <Button onClick={toggle} className="play-button" size="icon" aria-label={label}>
        {loading ? <LoaderCircle className="loading-icon" /> : playing ? <Pause fill="currentColor" /> : state === "error" ? <RotateCcw /> : <Play fill="currentColor" />}
      </Button>
      <div className="play-caption"><span>{loading ? "Conectando…" : playing ? "Pausar" : state === "error" ? "Tentar novamente" : "Ouvir ao vivo"}</span><small>{playing ? "Transmissão em tempo real" : "Direto do espaço, para você"}</small></div>
      {playing && <div className="equalizer" aria-hidden="true"><i /><i /><i /><i /></div>}
    </div>
    <div className="volume-row"><span className="volume-label">Volume</span>
      <Button variant="ghost" size="icon" aria-label={volume === 0 ? "Ativar som" : "Silenciar"} onClick={() => setVolume(volume === 0 ? 0.75 : 0)}>{volume === 0 ? <VolumeX /> : <Volume2 />}</Button>
      <input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
      <span>{Math.round(volume * 100)}%</span>
    </div>
    <p className="player-notice" role="status" aria-live="polite">{message || (nowPlaying.isError ? "Informações da faixa indisponíveis no momento." : !song && !compact ? "Informações da faixa aguardando conexão." : "")}</p>
    
  </section>;
}