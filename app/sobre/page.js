import Link from "next/link";
import Reveal from "../../components/Reveal";
import { BUSINESS } from "../../lib/data";

export const metadata = {
  title: "Sobre",
  description:
    "Conheça a Beautique Estética & Hair, em Itapeva/SP: estética corporal e facial, salão de beleza e Dia da Noiva & Spa.",
};

export default function SobrePage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Sobre a Beautique</p>
        <h1>Beleza com calma, <em>em Itapeva</em></h1>
        <p className="page-lead">
          A Beautique Estética &amp; Hair reúne estética corporal e facial, salão de beleza e
          Dia da Noiva &amp; Spa em um só endereço: {BUSINESS.address}.
        </p>
      </section>

      <section className="section section-tight">
        <div className="about-grid">
          <Reveal>
            <article className="about-card">
              <h2>A experiência</h2>
              <p>
                No perfil oficial, a Beautique se apresenta como “a sua melhor experiência
                estética”. A ideia desta prévia é traduzir isso em um site: acolhedor,
                elegante e direto ao ponto, com agendamento pelo WhatsApp.
              </p>
            </article>
          </Reveal>
          <Reveal delay={120}>
            <article className="about-card">
              <h2>Tudo no mesmo lugar</h2>
              <p>
                Estética facial, estética corporal, salão de beleza e Dia da Noiva &amp; Spa
                sem precisar atravessar a cidade. Você agenda, chega e aproveita o seu momento.
              </p>
            </article>
          </Reveal>
          <Reveal delay={240}>
            <article className="about-card">
              <h2>Veja o espaço de verdade</h2>
              <p>
                As imagens desta prévia são ilustrativas. As fotos reais do espaço e do
                trabalho da equipe estão no Instagram {BUSINESS.instagramHandle}.
              </p>
              <a className="text-link" href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer">
                Abrir o Instagram
              </a>
            </article>
          </Reveal>
        </div>

        <Reveal className="note-card">
          <h2>História, equipe e diferenciais</h2>
          <p>
            Esta parte fica reservada para a história oficial da Beautique, contada pela
            própria equipe, com fotos reais do espaço. Na prévia, nada foi inventado aqui.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/contato">
              Agendar um horário
            </Link>
            <Link className="btn btn-outline" href="/servicos">
              Conhecer os serviços
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
