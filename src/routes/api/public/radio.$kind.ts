import { createFileRoute } from "@tanstack/react-router";

// Proxy somente-leitura para endereços PÚBLICOS fixos do AzuraCast (HTTP → HTTPS do site).
// Nenhuma credencial é usada; o visitante não escolhe a URL de destino.
// O servidor de hospedagem (Cloudflare Workers) recusa fetch direto para IP numérico.
// sslip.io é um DNS público que resolve "163.176.235.71.sslip.io" para o mesmo IP da VPS.
const BASE = "http://163.176.235.71.sslip.io";
const STATION = "satelite-perdido";
const TARGETS: Record<string, string> = {
  nowplaying: `${BASE}/api/nowplaying/${STATION}`,
  stream: `${BASE}/listen/${STATION}/radio.mp3`,
};

export const Route = createFileRoute("/api/public/radio/$kind")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const target = TARGETS[params.kind];
        if (!target) return new Response("Not found", { status: 404 });
        try {
          const upstream = await fetch(target, { redirect: "follow", headers: { accept: params.kind === "stream" ? "audio/*" : "application/json" } });
          if (!upstream.ok || !upstream.body) {
            console.error("AzuraCast respondeu", upstream.status, target);
            await upstream.body?.cancel();
          }
          if (!upstream.ok || !upstream.body) return new Response("Rádio indisponível", { status: 502 });
          const headers = new Headers({ "content-type": upstream.headers.get("content-type") ?? "application/octet-stream" });
          headers.set("cache-control", params.kind === "stream" ? "no-store" : "public, max-age=5");
          return new Response(upstream.body, { status: 200, headers });
        } catch (error) {
          console.error("AzuraCast inacessível", target, error instanceof Error ? `${error.name}: ${error.message} ${String((error as { cause?: unknown }).cause ?? "")}` : error);
          return new Response("Rádio indisponível", { status: 502 });
        }
      },
    },
  },
});
