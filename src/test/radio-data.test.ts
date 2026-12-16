import { describe, expect, it } from "vitest";
import { parseNowPlaying, publicUrl } from "@/lib/radio-data";

describe("Dados reais da rádio", () => {
  it("não inventa música ou artista quando a API não informa", () => {
    expect(parseNowPlaying({}).title).toBe("");
    expect(parseNowPlaying({}).artist).toBe("");
  });
  it("lê música, artista, capa e endereço público do AzuraCast", () => {
    expect(parseNowPlaying({ is_online: true, station: { listen_url: "https://radio.example/live" }, now_playing: { song: { title: "Título recebido", artist: "Artista recebido", art: "https://radio.example/art.jpg" } } })).toEqual({ title: "Título recebido", artist: "Artista recebido", art: "https://radio.example/art.jpg", live: true, streamUrl: "https://radio.example/live", history: [] });
  });
  it("lista no máximo 10 músicas do histórico real, sem inventar campos", () => {
    const song_history = Array.from({ length: 12 }, (_, i) => ({ played_at: 1000 + i, song: { title: `T${i}`, artist: "" } }));
    const history = parseNowPlaying({ song_history: [...song_history, { song: {} }] }).history;
    expect(history).toHaveLength(10);
    expect(history[0]).toEqual({ title: "T0", artist: "", playedAt: 1000 });
  });
  it("aceita apenas endereços web para a transmissão", () => {
    expect(publicUrl("javascript:alert(1)")).toBe("");
    expect(publicUrl("https://radio.example/live")).toBe("https://radio.example/live");
  });
});