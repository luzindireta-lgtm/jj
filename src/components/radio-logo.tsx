import logo from "@/assets/logo.webp.asset.json";

export function RadioLogo({ className = "" }: { className?: string }) {
  return <img src={logo.url} alt="Rádio Satélite Perdido" className={className} width={378} height={277} />;
}