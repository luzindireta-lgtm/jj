import { createFileRoute } from "@tanstack/react-router";
import { Mail, ArrowUpRight } from "lucide-react";
import { RadioPage } from "@/components/radio-page";
import { Button } from "@/components/ui/button";
import { radioConfig } from "@/lib/radio-config";
import { radioHead } from "@/lib/radio-data";

export const Route = createFileRoute("/contato")({ head: () => radioHead("Contato", "Entre em contato com a Rádio Satélite Perdido."), component: ContactPage });
function ContactPage() {
  return <RadioPage title="Mande um sinal." eyebrow="CONTATO"><p className="intro-copy">Do seu mundo para o nosso.</p><p>Para mensagens, sugestões e conversas sobre a rádio.</p>{radioConfig.contactEmail ? <Button asChild variant="outline" className="contact-button"><a href={`mailto:${radioConfig.contactEmail}`}><Mail />{radioConfig.contactEmail}<ArrowUpRight /></a></Button> : <p className="contact-pending"><Mail size={20} /> O canal de contato será divulgado em breve.</p>}</RadioPage>;
}