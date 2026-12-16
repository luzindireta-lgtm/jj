import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CassetteTape, Disc3, FastForward, LoaderCircle, Pause, Play, Square, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { type DeviceMode, type MechanicalPhase } from "@/lib/device-motion";
import { useDeviceMotion } from "@/hooks/use-device-motion";
import vinyl from "@/assets/vinyl-round.webp.asset.json";
import { RadioLogo } from "./radio-logo";
import { useRadioPlayer } from "./radio-context";

function EquipmentDisplay() {
  const { nowPlaying, state } = useRadioPlayer();
  return <div className="equipment-display" aria-live="polite">
    <div className="display-heading"><span>RÁDIO SATÉLITE PERDIDO</span><span className={state === "playing" ? "display-led active" : "display-led"} />
      <span>{state === "playing" ? "AO VIVO" : state === "loading" ? "CONECTANDO" : "EM ESPERA"}</span></div>
    <strong>{nowPlaying.data?.title || "Aguardando informações da faixa"}</strong>
    <span className="display-artist">{nowPlaying.data?.artist || ""}</span>
  </div>;
}

function EquipmentControls({ mode }: { mode: DeviceMode }) {
  const { state, toggle, volume, setVolume, message } = useRadioPlayer();
  const playing = state === "playing";
  const loading = state === "loading";
  return <div className="equipment-controls">
    <div className="physical-keys">
      <Button variant="secondary" className="physical-key" aria-label={loading ? "Cancelar conexão" : playing && mode === "disco" ? "Pausar transmissão" : "Ouvir ao vivo"} onClick={() => { if (mode === "disco" || !playing) void toggle(); }} title={playing && mode === "disco" ? "Pausar transmissão" : "Ouvir ao vivo"}>
        {loading ? <LoaderCircle className="loading-icon" /> : playing && mode === "disco" ? <Pause /> : <Play fill="currentColor" />}<span>{playing && mode === "disco" ? "PAUSE" : "PLAY"}</span>
      </Button>
      {mode === "cassete" && <>
        <Button variant="secondary" className="physical-key" disabled={!playing} aria-label="Pausar transmissão" title="Pausar transmissão" onClick={() => { if (playing) void toggle(); }}><Pause /><span>PAUSE</span></Button>
        <Button variant="secondary" className="physical-key" disabled={!playing && !loading} aria-label="Parar transmissão" title="Parar transmissão" onClick={() => { if (playing || loading) void toggle(); }}><Square fill="currentColor" /><span>STOP</span></Button>
        <Button variant="secondary" className="physical-key" disabled title="Avanço indisponível em uma transmissão ao vivo" aria-label="Avanço indisponível na rádio ao vivo"><FastForward /><span>FF</span></Button>
      </>}
    </div>
    <div className="equipment-volume"><Button variant="ghost" size="icon" title={volume === 0 ? "Ativar som" : "Silenciar"} aria-label={volume === 0 ? "Ativar som" : "Silenciar"} onClick={() => setVolume(volume === 0 ? 0.75 : 0)}>{volume === 0 ? <VolumeX /> : <Volume2 />}</Button><label><span>VOLUME</span><input type="range" min="0" max="1" step="0.01" value={volume} aria-label="Volume do equipamento" onChange={e => setVolume(Number(e.target.value))} /></label><output>{Math.round(volume * 100)}%</output></div>
    {message && <p className="equipment-message" role="status">{message}</p>}
  </div>;
}

function Turntable({ phase, spinning }: { phase: MechanicalPhase; spinning: boolean }) {
  const { state } = useRadioPlayer();
  const needleDown = (phase === "lowering" || phase === "ready") && state === "playing";
  const positioned = phase !== "presenting";
  return <div className={`turntable phase-${phase} ${spinning ? "is-spinning" : ""} ${needleDown ? "needle-down" : "needle-up"} ${positioned ? "arm-positioned" : ""}`} data-phase={phase} data-spinning={spinning}>
    <div className="turntable-top">
      <span className="hardware-screw screw-tl" /><span className="hardware-screw screw-tr" /><span className="hardware-screw screw-bl" /><span className="hardware-screw screw-br" />
      <div className="platter-rim"><div className="equipment-record"><img src={vinyl.url} alt="Disco preto com sulcos" /><div className="equipment-record-label"><RadioLogo /><span className="record-spindle" /></div></div></div>
      <div className="arm-base"><div className="arm-pivot" /><div className="tonearm-mechanism"><div className="arm-counterweight" /><div className="arm-shaft"><div className="headshell"><i /><i /><i /><span className="stylus" /></div></div></div></div>
      <div className="arm-rest" /><div className="cue-lever" />
      <div className="deck-mark"><strong>SATÉLITE</strong><span>PERDIDO / DIRECT DRIVE</span></div>
      <div className="speed-mark"><span className={spinning ? "deck-led active" : "deck-led"} /><span>33⅓ · STEREO</span></div>
    </div>
    <div className="turntable-front"><EquipmentDisplay /><EquipmentControls mode="disco" /></div>
    <span className="deck-foot foot-left" /><span className="deck-foot foot-right" />
  </div>;
}

function Cassette({ phase, spinning }: { phase: MechanicalPhase; spinning: boolean }) {
  return <div className={`walkman phase-${phase} ${spinning ? "is-spinning" : ""}`} data-phase={phase} data-spinning={spinning}>
    <div className="walkman-top"><span>STEREO CASSETTE PLAYER</span><span className="headphone-jack" /><span>PHONES</span></div>
    <div className="walkman-shell"><span className="hardware-screw screw-tl" /><span className="hardware-screw screw-tr" />
      <div className="walkman-brand"><strong>SATÉLITE</strong><span>PERDIDO / PORTABLE STEREO</span></div>
      <div className="cassette-compartment"><div className="cassette-tape"><div className="cassette-label"><span>RÁDIO SATÉLITE PERDIDO</span><b>A</b><span>C90 · HIGH BIAS</span></div>
        <div className="tape-window"><div className="tape-roll tape-roll-left"><div className="tape-reel"><i /><i /><i /></div></div><div className="tape-bridge" /><div className="tape-roll tape-roll-right"><div className="tape-reel"><i /><i /><i /></div></div></div>
        <div className="cassette-bottom"><span>STEREO</span><span>70 μs / CrO₂</span></div>
      </div><div className="cassette-door"><span className="door-caption">AUTO REVERSE</span><div className="door-latch" /></div></div>
      <EquipmentDisplay /><EquipmentControls mode="cassete" />
      <div className="walkman-bottom"><span>DOLBY NR</span><span>METAL / NORMAL</span><span className="speaker-grille" /></div>
      <span className="hardware-screw screw-bl" /><span className="hardware-screw screw-br" />
    </div>
  </div>;
}

function EquipmentExperience({ mode }: { mode: DeviceMode }) {
  const { state } = useRadioPlayer();
  const { phase, spinning } = useDeviceMotion(mode, state === "playing");
  return mode === "disco" ? <Turntable phase={phase} spinning={spinning} /> : <Cassette phase={phase} spinning={spinning} />;
}

export function RadioEquipmentModes() {
  const [mode, setMode] = useState<DeviceMode | null>(null);
  return <>
    <div className="equipment-mode-selector" aria-label="Equipamentos de reprodução"><span className="mode-caption">ESCOLHA SEU EQUIPAMENTO</span><div>
      <Button asChild variant="outline" className="equipment-mode-button"><Link to="/disco"><Disc3 /><span>DISCO</span><span className="mode-number">01</span></Link></Button>
      <Button variant="outline" className="equipment-mode-button" onClick={() => setMode("cassete")}><CassetteTape /><span>CASSETE</span><span className="mode-number">02</span></Button>
    </div></div>
    <Dialog open={mode !== null} onOpenChange={open => { if (!open) setMode(null); }}>
      <DialogContent className={`equipment-modal equipment-modal-${mode ?? "disco"}`} aria-describedby="equipment-description">
        <DialogTitle className="equipment-modal-title">{mode === "disco" ? "Disco" : "Cassete"}<span>RÁDIO SATÉLITE PERDIDO</span></DialogTitle>
        <DialogDescription id="equipment-description" className="sr-only">Equipamento de reprodução da mesma transmissão ao vivo.</DialogDescription>
        {mode && <EquipmentExperience key={mode} mode={mode} />}
      </DialogContent>
    </Dialog>
  </>;
}