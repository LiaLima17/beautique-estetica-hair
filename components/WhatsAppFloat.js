import { whatsappLink } from "../lib/data";

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink("Oi, tudo bem? Queria agendar um horário na Beautique.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Agendar pelo WhatsApp da Beautique"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16 3.5c-6.9 0-12.5 5.6-12.5 12.5 0 2.2.6 4.4 1.7 6.3L3.5 28.5l6.4-1.7c1.8 1 3.9 1.5 6.1 1.5 6.9 0 12.5-5.6 12.5-12.5S22.9 3.5 16 3.5Zm6.2 17.7c-.3.8-1.6 1.5-2.3 1.6-.6.1-1.3.2-4.3-.9-3.6-1.4-5.9-5-6.1-5.3-.2-.2-1.4-1.9-1.4-3.6s.9-2.6 1.2-2.9c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6l1.1 2.7c.1.2.2.5 0 .8l-.5.7-.5.6c-.2.2-.4.4-.2.8.2.4 1 1.7 2.2 2.7 1.5 1.3 2.8 1.8 3.2 1.9.4.2.6.1.9-.2l1.2-1.4c.3-.3.5-.3.9-.2l2.7 1.3c.4.2.7.3.8.5 0 .1 0 .8-.3 1.1Z" />
      </svg>
      <span>Agendar</span>
    </a>
  );
}
