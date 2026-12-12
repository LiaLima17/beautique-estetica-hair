import BookingForm from "../../components/BookingForm";
import Reveal from "../../components/Reveal";
import { BUSINESS, whatsappLink } from "../../lib/data";

export const metadata = {
  title: "Contato e agendamento",
  description:
    "Agende pelo WhatsApp da Beautique Estética & Hair, em Itapeva/SP. Endereço, Instagram e formulário de agendamento.",
};

export default function ContatoPage() {
  const mapsQuery = encodeURIComponent(
    "Beautique Estética & Hair, R. Érico Pimentel Dias, 187, Itapeva, SP"
  );

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Contato e agendamento</p>
        <h1>Vamos marcar <em>o seu horário?</em></h1>
        <p className="page-lead">
          Preencha rapidinho e o WhatsApp da Beautique abre com a mensagem pronta. Se preferir,
          chama direto no {BUSINESS.phoneDisplay}.
        </p>
      </section>

      <section className="section section-tight">
        <div className="contact-grid">
          <Reveal>
            <BookingForm />
          </Reveal>

          <Reveal delay={140}>
            <aside className="contact-card" aria-label="Dados de contato da Beautique">
              <h2>Beautique Estética &amp; Hair</h2>
              <dl>
                <div>
                  <dt>Endereço</dt>
                  <dd>{BUSINESS.address}</dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={whatsappLink()} target="_blank" rel="noreferrer">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Instagram</dt>
                  <dd>
                    <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer">
                      {BUSINESS.instagramHandle}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Horário</dt>
                  <dd>{BUSINESS.hoursNote}. Confirme pelo WhatsApp antes de ir.</dd>
                </div>
              </dl>
              <a
                className="btn btn-outline btn-block"
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noreferrer"
              >
                Como chegar
              </a>
              <p className="form-note">
                Prévia conceitual: endereço, telefone e Instagram conferidos no perfil oficial.
                Horário, procedimentos e valores a confirmar com a Beautique.
              </p>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
