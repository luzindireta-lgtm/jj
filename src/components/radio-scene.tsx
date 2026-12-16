import { useRadioPlayer } from "./radio-context";
import { RadioPlayer } from "./radio-player";
import { RadioEquipmentModes } from "./radio-equipment";
import satellite from "@/assets/satellite-clean.webp.asset.json";
import woman from "@/assets/woman-clean.webp.asset.json";

function RecentTracks() {
  const { nowPlaying } = useRadioPlayer();
  const history = nowPlaying.data?.history?.slice(0, 5) ?? [];

  return (
    <section className="recent-tracks" aria-label="Últimas cinco músicas tocadas">
      <div className="recent-tracks-heading">
        <span className="recent-tracks-led" />
        <span>REGISTRO DE TRANSMISSÃO</span>
        <small>ÚLTIMAS 05</small>
      </div>
      <ol>
        {history.length > 0 ? history.map((track, index) => (
          <li key={`${track.playedAt ?? "track"}-${track.title}-${index}`}>
            <span className="recent-track-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="recent-track-copy">
              <strong>{track.title}</strong>
              <small>{track.artist || "Artista não informado"}</small>
            </span>
            <time>{track.playedAt ? new Date(track.playedAt * 1000).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "— —"}</time>
          </li>
        )) : (
          <li className="recent-tracks-empty">O histórico aparecerá aqui quando a rádio começar a transmitir.</li>
        )}
      </ol>
      <p>ARQUIVO SONORO · SATÉLITE PERDIDO</p>
    </section>
  );
}

export function RadioScene() {
  return (
    <main className="radio-scene">
      <img className="space-satellite" src={satellite.url} alt="Satélite retrô em órbita" />
      <img className="space-woman" src={woman.url} alt="Garota de camiseta branca flutuando no espaço, ouvindo música" />
      <div className="scene-player">
        <p className="scene-station-name">Rádio Satélite Perdido</p>
        <RadioPlayer />
        <RadioEquipmentModes />
      </div>
      <RecentTracks />
      <div className="scene-coordinate" aria-hidden="true">UM SINAL / ALÉM DA ÓRBITA</div>
    </main>
  );
}
