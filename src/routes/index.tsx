import { createFileRoute } from "@tanstack/react-router";
import { RadioScene } from "@/components/radio-scene";
import { radioHead } from "@/lib/radio-data";

export const Route = createFileRoute("/")({
  head: () => radioHead("Ouvir ao vivo", "Sintonize a Rádio Satélite Perdido. Música ao vivo, alma analógica e um sinal fora de órbita."),
  component: RadioScene,
});
