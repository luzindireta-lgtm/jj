import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { RadioPlayer } from "./radio-player";

export function RadioPage({ title, eyebrow, children }: { title: string; eyebrow: string; children: ReactNode }) {
  return <main className="content-page">
    <Button variant="ghost" asChild className="back-link"><Link to="/"><ArrowLeft /> Voltar à transmissão</Link></Button>
    <div className="content-layout"><section><p className="on-air-label">{eyebrow}</p><h1>{title}</h1><div className="page-body">{children}</div></section><aside><p className="aside-label">RÁDIO SATÉLITE PERDIDO</p><RadioPlayer compact /></aside></div>
  </main>;
}