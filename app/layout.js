import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";
import { BUSINESS } from "../lib/data";
import { LOGO_SRC } from "../lib/logo";
import "./globals.css";

export const metadata = {
  title: {
    default: "Beautique Estética & Hair | Itapeva/SP",
    template: "%s | Beautique Estética & Hair",
  },
  description:
    "Estética corporal e facial, salão de beleza e Dia da Noiva & Spa em Itapeva/SP. Agendamento pelo WhatsApp.",
  robots: { index: false, follow: false },
  icons: { icon: LOGO_SRC, apple: LOGO_SRC },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <p className="preview-bar">
          Prévia conceitual, ainda não é o site oficial da {BUSINESS.fullName}
        </p>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
