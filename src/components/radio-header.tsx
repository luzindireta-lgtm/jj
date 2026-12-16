import { Link } from "@tanstack/react-router";
import { Menu, X, Radio } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioLogo } from "./radio-logo";
import { useRadioPlayer } from "./radio-context";

export function RadioHeader() {
  const [open, setOpen] = useState(false);
  const { state } = useRadioPlayer();
  return <header className="radio-header">
    <Link to="/" className="brand-link" aria-label="Rádio Satélite Perdido — início"><RadioLogo /></Link>
    <div className="header-transmission"><span className={`signal-dot ${state === "playing" ? "is-playing" : ""}`} /><div>TRANSMISSÃO AO VIVO<small>{state === "playing" ? "SINAL: CONECTADO" : state === "loading" ? "SINAL: CONECTANDO" : "SINAL: EM ESPERA"}</small></div></div>
    <Button variant="ghost" size="icon" className="mobile-menu" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
    <nav aria-label="Navegação principal" className={open ? "header-nav is-open" : "header-nav"}>
      <Link to="/programacao" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>Programação</Link>
      <Link to="/sobre" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>Sobre</Link>
      <Link to="/contato" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>Contato</Link>
    </nav>
    <Radio className="header-radio" aria-hidden="true" />
  </header>;
}