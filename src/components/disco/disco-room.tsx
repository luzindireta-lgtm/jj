import { useRadioPlayer } from "@/components/radio-context";
import { lastFiveTracks } from "@/lib/disco-controls";
import { DiscoFooter } from "./disco-controls";
import { DiscoScene } from "./disco-scene";

function RoomHistory() {
  const { nowPlaying } = useRadioPlayer();
  const history = lastFiveTracks(nowPlaying.data?.history ?? []);
  return <aside className="room-history" aria-label="Últimas cinco músicas">
    <div className="room-history-heading"><span>ÚLTIMAS FAIXAS</span><small>05</small></div>
    {history.length ? <ol>{history.map((track, index) => <li key={`${track.playedAt}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{track.title || "Título não informado"}</strong><small>{track.artist || "Artista não informado"}</small></div></li>)}</ol> : <p>{nowPlaying.isError ? "Histórico temporariamente indisponível." : nowPlaying.isFetching ? "Consultando o sinal…" : "Nenhuma faixa registrada ainda."}</p>}
  </aside>;
}

export function DiscoRoom() {
  return <main className="disco-room">
    <section className="room-stage" aria-label="Modo Disco"><DiscoScene /><RoomHistory /></section>
    <DiscoFooter />
  </main>;
}