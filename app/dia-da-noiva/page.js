import Link from "next/link";
import Peony from "../../components/Peony";
import Reveal from "../../components/Reveal";
import { BRIDE_STEPS, BUSINESS, whatsappLink } from "../../lib/data";

export const metadata = {
  title: "Dia da Noiva & Spa",
  description:
    "Dia da Noiva & Spa na Beautique, em Itapeva/SP. Estética, salão e spa no mesmo espaço. Detalhes e valores a confirmar.",
};

export default function DiaDaNoivaPage() {
  return (
    <>
      <section className="page-hero page-hero-split">
        <div>
          <p className="eyebrow">Dia da Noiva &amp; Spa</p>
          <h1>Um dia só seu, <em>antes do grande dia</em></h1>
          <p className="page-lead">
            Na Beautique, o Dia da Noiva &amp; Spa reúne estética, salão de beleza e spa no
            mesmo endereço em Itapeva, para você se preparar com calma e aproveitar cada
            minuto.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={whatsappLink(
                "Oi, tudo bem? Queria saber mais sobre o Dia da Noiva & Spa da Beautique e consultar a minha data."
              )}
              target="_blank"
              rel="noreferrer"
            >
              Consultar a minha data
            </a>
            <Link className="btn btn-outline" href="/servicos">
              Ver os serviços
            </Link>
          </div>
          <p className="hero-note">
            Pacotes, o que está incluído e valores são montados e confirmados com a Beautique.
            Nada aqui é preço fechado.
          </p>
        </div>
        <div className="arch arch-small" role="img" aria-label="Ilustração de uma peônia rosé, arte ilustrativa da prévia">
          <Peony />
          <div className="arch-caption">
            <span>Dia da Noiva</span>
            <small>arte ilustrativa da prévia</small>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow eyebrow-gold">Como funciona</p>
            <h2>Da conversa <em>ao espelho</em></h2>
          </Reveal>
        </div>
        <ol className="step-list step-list-wide">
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
      </section>

      <section className="section">
        <Reveal className="note-card">
          <p className="eyebrow">Onde acontece</p>
          <h2>{BUSINESS.address}</h2>
          <p>
            Quer ver o espaço e o trabalho da equipe antes de decidir? No Instagram{" "}
            {BUSINESS.instagramHandle} estão as fotos reais da Beautique. Nesta prévia, as
            imagens são ilustrativas.
          </p>
          <div className="hero-actions">
            <a className="btn btn-outline" href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer">
              Ver o Instagram
            </a>
            <Link className="btn btn-primary" href="/contato">
              Falar com a Beautique
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
