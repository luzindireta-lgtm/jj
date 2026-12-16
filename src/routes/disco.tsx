import { createFileRoute } from "@tanstack/react-router";
import { DiscoRoom } from "@/components/disco/disco-room";
import { radioHead } from "@/lib/radio-data";

export const Route = createFileRoute("/disco")({
  ssr: false,
  head: () => radioHead("Sala de audição — Disco", "Ouça a Rádio Satélite Perdido na vitrola fotografada: transmissão ao vivo, controle de volume e últimas cinco faixas reais."),
  component: DiscoRoom,
});