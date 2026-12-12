import Link from "next/link";
import Reveal from "../../components/Reveal";
import { SERVICES, whatsappLink } from "../../lib/data";

export const metadata = {
  title: "Serviços",
  description:
    "Estética facial, estética corporal e salão de beleza na Beautique, em Itapeva/SP. Procedimentos e valores a confirmar com a equipe.",
};

export default function ServicosPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Serviços</p>
        <h1>Cuidado completo, <em>do seu jeito</em></h1>
        <p className="page-lead">
          Estética facial, estética corporal e salão de beleza no mesmo endereço em Itapeva.
          A lista completa de procedimentos, duração e valores é confirmada direto com a
          Beautique, pelo WhatsApp.
        </p>
      </section>

      <section className="section section-tight">
        <div className="service-detail-list">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 80}>
              <article className="service-detail" id={service.id}>
                <p className="service-number">{service.number}</p>
                <div>
                  <h2>{service.title}</h2>
                  <p>{service.detail}</p>
                  <ul className="check-list">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <a
                  className="btn btn-outline"
                  href={whatsappLink(
                    `Oi, tudo bem? Queria saber mais sobre ${service.title.toLowerCase()} na Beautique.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Perguntar no WhatsApp
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="note-card">
          <h2>Não sabe por onde começar?</h2>
          <p>
            Chama no WhatsApp e conta o que você procura. A equipe indica o caminho e confirma
            horários e valores, sem compromisso.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/contato">
              Agendar um horário
            </Link>
            <Link className="btn btn-outline" href="/dia-da-noiva">
              Ver o Dia da Noiva &amp; Spa
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
