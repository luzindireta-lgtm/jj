import { createFileRoute } from "@tanstack/react-router";
import { RadioPage } from "@/components/radio-page";
import { radioHead } from "@/lib/radio-data";

export const Route = createFileRoute("/sobre")({ head: () => radioHead("Sobre", "Conheça a Rádio Satélite Perdido, uma transmissão à deriva em um universo de música."), component: AboutPage });
function AboutPage() {
  return <RadioPage title="Uma transmissão à deriva." eyebrow="SOBRE A RÁDIO"><p className="intro-copy">Rádio Satélite Perdido.</p><p>Entre o espaço e o som, uma frequência para quem gosta de sair de órbita.</p><p>Uma rádio online com alma analógica. O universo retrô, os discos de vinil e a imaginação encontram seu lugar aqui — na companhia da música.</p><div className="page-signature">UM SINAL FORA DE ÓRBITA.</div></RadioPage>;
}