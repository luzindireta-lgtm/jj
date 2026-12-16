// Somente URLs públicas: nunca adicione credenciais administrativas aqui.
// Também podem ser preenchidas nas variáveis VITE_RADIO_* do projeto.
export const radioConfig = {
  streamUrl: import.meta.env["VITE_RADIO_STREAM_URL"] ?? "/api/public/radio/stream",
  nowPlayingUrl: import.meta.env["VITE_RADIO_NOW_PLAYING_URL"] ?? "/api/public/radio/nowplaying",
  scheduleUrl: import.meta.env["VITE_RADIO_SCHEDULE_URL"] ?? "",
  contactEmail: import.meta.env["VITE_RADIO_CONTACT_EMAIL"] ?? "",
  // Programação manual: { title: "Nome real", days: "Dias", time: "Horário" }.
  schedule: [] as Array<{ title: string; days: string; time: string }>,
};