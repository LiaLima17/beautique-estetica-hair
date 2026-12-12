import Link from "next/link";
import { BUSINESS, NAV, whatsappLink } from "../lib/data";
import { LOGO_SRC } from "../lib/logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="brand brand-footer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-logo brand-logo-footer" src={LOGO_SRC} alt="Logo da Beautique" width="68" height="68" />
            <span className="wordmark wordmark-light">
              <span className="wordmark-name">Beautique</span>
              <span className="wordmark-sub">estética &amp; hair</span>
            </span>
          </p>
          <p className="footer-tagline">{BUSINESS.tagline}, em {BUSINESS.city}.</p>
        </div>

        <nav aria-label="Páginas do site">
          <h2>Navegação</h2>
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div>
          <h2>Contato</h2>
          <p>{BUSINESS.address}</p>
          <p>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp {BUSINESS.phoneDisplay}
            </a>
          </p>
          <p>
            <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer">
              Instagram {BUSINESS.instagramHandle}
            </a>
          </p>
          <p className="footer-note">{BUSINESS.hoursNote}.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Prévia conceitual, ainda não é o site oficial. Fotos ilustrativas, informações a confirmar com a Beautique.</p>
        <p>Prévia feita por Lia Lima</p>
      </div>
    </footer>
  );
}
