import Link from "next/link";
import Peony from "../components/Peony";
import Reveal from "../components/Reveal";
import { BRIDE_STEPS, BUSINESS, SERVICES, whatsappLink } from "../lib/data";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="hero-watermark" aria-hidden="true">
          BEAUTIQUE
        </p>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Estética &amp; Hair · {BUSINESS.city}</p>
            <h1>
              A sua melhor
              <em> experiência estética</em>
            </h1>
            <p className="hero-lead">
              Estética corporal e facial, salão de beleza e Dia da Noiva &amp; Spa,
              em um só endereço em Itapeva.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={whatsappLink("Oi, tudo bem? Queria agendar um horário na Beautique.")}
                target="_blank"
                rel="noreferrer"
              >
                Agendar pelo WhatsApp
              </a>
              <Link className="btn btn-outline" href="/servicos">
                Conhecer os serviços
              </Link>
            </div>
            <p className="hero-note">
              {BUSINESS.address}. Fotos ilustrativas nesta prévia, para trocar pelas oficiais.
            </p>
          </div>

          <div className="hero-visual">
            <div className="arch" role="img" aria-label="Ilustração de uma peônia rosé se abrindo, arte ilustrativa da prévia">
              <Peony />
              <div className="arch-caption">
                <span>Beautique</span>
                <small>arte ilustrativa da prévia</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, copy) => (
            <span key={copy}>
              Estética facial · Estética corporal · Salão de beleza · Dia da Noiva &amp; Spa · Itapeva/SP ·&nbsp;
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">Serviços</p>
            <h2>Beleza e cuidado, <em>no mesmo lugar</em></h2>
          </Reveal>
          <Reveal delay={120}>
            <p>
              Três frentes confirmadas no perfil oficial da Beautique. A lista completa de
              procedimentos e valores é confirmada com a equipe, sem letra miúda.
            </p>
            <Link className="text-link" href="/servicos">
              Ver todos os serviços
            </Link>
          </Reveal>
        </div>

        <div className="service-grid">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 120}>
              <article className="service-card">
                <p className="service-number">{service.number}</p>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <Link className="text-link" href={`/servicos#${service.id}`}>
                  Saber mais
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-dark bride-band">
        <div className="bride-grid">
          <Reveal>
            <p className="eyebrow eyebrow-gold">Dia da Noiva &amp; Spa</p>
            <h2>O seu dia, <em>sem correria</em></h2>
            <p>
              Um momento só seu antes do grande dia, com estética, salão e spa no mesmo
              espaço. A proposta é montada com você, de acordo com a data e com o que você
              imagina. Detalhes e valores a confirmar com a Beautique.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-gold" href="/dia-da-noiva">
                Conhecer o Dia da Noiva
              </Link>
              <a
                className="btn btn-outline-light"
                href={whatsappLink("Oi, tudo bem? Queria saber mais sobre o Dia da Noiva & Spa da Beautique.")}
                target="_blank"
                rel="noreferrer"
              >
                Perguntar no WhatsApp
              </a>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <ol className="step-list">
              {BRIDE_STEPS.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section visit">
        <Reveal className="visit-card">
          <p className="eyebrow">Visite a Beautique</p>
          <h2>{BUSINESS.address}</h2>
          <p>
            Agendamento pelo WhatsApp {BUSINESS.phoneDisplay} ou pelo Instagram{" "}
            {BUSINESS.instagramHandle}. {BUSINESS.hoursNote}.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/contato">
              Agendar um horário
            </Link>
            <a className="btn btn-outline" href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer">
              Ver o Instagram
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
