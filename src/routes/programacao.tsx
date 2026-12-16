import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, History, MapPin } from "lucide-react";
import { useRadioPlayer } from "@/components/radio-context";
import { RadioPage } from "@/components/radio-page";
import { radioConfig } from "@/lib/radio-config";
import { publicUrl, radioHead } from "@/lib/radio-data";

export const Route = createFileRoute("/programacao")({
  head: () => radioHead("Programação", "Acompanhe a programação da Rádio Satélite Perdido e continue ouvindo a transmissão."),
  component: SchedulePage,
});

function SchedulePage() {
  const schedule = useQuery({ queryKey: ["schedule", radioConfig.scheduleUrl], enabled: Boolean(publicUrl(radioConfig.scheduleUrl)), queryFn: async ({ signal }) => {
    const response = await fetch(radioConfig.scheduleUrl, { signal });
    if (!response.ok) throw new Error("Programação indisponível");
    const data: unknown = await response.json();
    if (!Array.isArray(data)) throw new Error("Programação indisponível");
    return data.flatMap((entry: unknown) => {
      if (!entry || typeof entry !== "object" || !("title" in entry) || !("start" in entry) || typeof entry.title !== "string" || typeof entry.start !== "string") return [];
      const date = new Date(entry.start);
      if (Number.isNaN(date.getTime())) return [];
      return [{ title: entry.title, days: date.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "short" }), time: date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) }];
    });
  }, retry: 1, staleTime: 60000 });
  const { nowPlaying } = useRadioPlayer();
  const history = nowPlaying.data?.history ?? [];
  const items = schedule.data ?? radioConfig.schedule;
  return <RadioPage title="Programação" eyebrow="NA NOSSA FREQUÊNCIA">
    {items.length ? <div className="schedule-list">{items.map((item, index) => <article key={`${item.title}-${index}`}><span>{item.time}</span><div><h2>{item.title}</h2><p>{item.days}</p></div></article>)}</div> : <div className="empty-schedule"><CalendarDays size={32} /><h2>{schedule.isFetching ? "Consultando a programação…" : "Novas coordenadas em breve."}</h2><p>{schedule.isError ? "A programação está temporariamente indisponível." : "A programação da rádio ainda não foi publicada."}</p></div>}
    <section className="radio-section" aria-labelledby="history-title">
      <p className="aside-label"><History size={13} /> REGISTRO DE BORDO</p>
      <h2 id="history-title">Últimas músicas</h2>
      {history.length ? <ol className="history-list">{history.map((item, index) => <li key={`${item.playedAt ?? index}-${index}`}><span>{item.playedAt ? new Date(item.playedAt * 1000).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "—"}</span><div><strong>{item.title || "Título não informado"}</strong>{item.artist && <small>{item.artist}</small>}</div></li>)}</ol>
        : <p className="section-note">{nowPlaying.isError ? "Não foi possível falar com a rádio agora. Tentaremos de novo em instantes." : nowPlaying.isFetching ? "Consultando o histórico…" : "Nenhuma música registrada ainda."}</p>}
    </section>
    <section className="radio-section" aria-labelledby="listeners-title">
      <p className="aside-label"><MapPin size={13} /> SINAIS RECEBIDOS</p>
      <h2 id="listeners-title">De onde nos ouvem</h2>
      <p className="section-note">A localização dos ouvintes não é publicada pela rádio de forma aberta, por isso ela não é exibida aqui.</p>
    </section>
  </RadioPage>;
}