import { useEffect, useRef } from "react";
import { LoaderCircle, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRadioPlayer } from "@/components/radio-context";
import { clampVolume, volumeAngle, volumeFromDrag } from "@/lib/disco-controls";

export function DiscoPlayButton({ physical = false }: { physical?: boolean }) {
  const { state, toggle } = useRadioPlayer();
  const label = state === "loading" ? "Cancelar conexão" : state === "playing" ? "Pausar transmissão" : "Ouvir ao vivo";
  return <Button variant="secondary" className={physical ? "disco-physical-play" : "room-play"} aria-label={`${label}${physical ? " na vitrola" : " no rodapé"}`} title={label} onClick={() => void toggle()} aria-pressed={state === "playing"}>
    {state === "loading" ? <LoaderCircle className="loading-icon" /> : state === "playing" ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
    {physical && <span>{state === "playing" ? "PAUSE" : state === "loading" ? "…" : "PLAY"}</span>}
  </Button>;
}

export function DiscoDisplay({ walkman = false }: { walkman?: boolean }) {
  const { state, nowPlaying } = useRadioPlayer();
  const status = state === "playing" ? "TOCANDO" : state === "loading" ? "CONECTANDO" : state === "error" ? "SEM SINAL" : "PAUSADO";
  return <div className={walkman ? "disco-display walkman-photo-display" : "disco-display"} aria-live="polite">
    <div className="disco-display-heading"><span>RÁDIO SATÉLITE PERDIDO</span><span className={state === "playing" ? "room-status active" : "room-status"}>{status}</span></div>
    <strong>{nowPlaying.data?.title || "Aguardando sinal da rádio"}</strong>
    <span className="disco-display-artist">{nowPlaying.data?.artist || ""}</span>
  </div>;
}

export function VolumeDial() {
  const { volume, setVolume } = useRadioPlayer();
  const indicator = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ y: number; volume: number } | null>(null);
  useEffect(() => { if (indicator.current) indicator.current.style.transform = `rotate(${volumeAngle(volume)}deg)`; }, [volume]);
  return <div className="room-volume">
    <Volume2 aria-hidden="true" />
    <div className="volume-dial-wrap"><span className="dial-min">0</span><span className="dial-max">10</span>
      <div className="volume-dial" role="slider" tabIndex={0} aria-label="Volume analógico" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(volume * 100)} aria-valuetext={`${Math.round(volume * 100)}%`} aria-orientation="vertical"
        onPointerDown={e => { drag.current = { y: e.clientY, volume }; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.focus(); }}
        onPointerMove={e => { if (drag.current) setVolume(volumeFromDrag(drag.current.volume, drag.current.y - e.clientY)); }}
        onPointerUp={e => { drag.current = null; if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); }}
        onPointerCancel={() => { drag.current = null; }}
        onKeyDown={e => { const changes: Record<string, number> = { ArrowUp: .05, ArrowRight: .05, ArrowDown: -.05, ArrowLeft: -.05, PageUp: .1, PageDown: -.1 }; const change = changes[e.key]; if (change !== undefined) { e.preventDefault(); setVolume(clampVolume(volume + change)); } else if (e.key === "Home" || e.key === "End") { e.preventDefault(); setVolume(e.key === "Home" ? 0 : 1); } }}>
        <span className="dial-face" ref={indicator}><i /></span>
      </div>
    </div>
    <div className="dial-caption"><span>VOLUME</span><output>{Math.round(volume * 100)}<small>%</small></output></div>
  </div>;
}

export function DiscoFooter() {
  const { state, nowPlaying, volume, setVolume, message } = useRadioPlayer();
  return <footer className="room-controls">
    <div className="room-transport"><DiscoPlayButton /><div><span className="room-transport-state">{state === "playing" ? "REPRODUZINDO" : state === "loading" ? "CONECTANDO" : state === "error" ? "SEM SINAL" : "EM ESPERA"}</span><strong>{nowPlaying.data?.title || "Rádio Satélite Perdido"}</strong><small>{nowPlaying.data?.artist || "TRANSMISSÃO AO VIVO"}</small></div></div>
    {message && <p className="room-error" role="status">{message}</p>}
    <div className="room-volume-controls"><Button variant="ghost" size="icon" className="room-mute" aria-label={volume === 0 ? "Ativar som" : "Silenciar"} title={volume === 0 ? "Ativar som" : "Silenciar"} onClick={() => setVolume(volume === 0 ? .75 : 0)}>{volume === 0 ? <VolumeX /> : <Volume2 />}</Button><VolumeDial /></div>
  </footer>;
}