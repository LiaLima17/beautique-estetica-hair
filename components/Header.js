"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BUSINESS, NAV, whatsappLink } from "../lib/data";
import { LOGO_SRC } from "../lib/logo";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Beautique, página inicial">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-logo" src={LOGO_SRC} alt="" width="52" height="52" />
          <span className="wordmark">
            <span className="wordmark-name">Beautique</span>
            <span className="wordmark-sub">estética &amp; hair</span>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Navegação principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "is-active" : undefined}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-small btn-outline"
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <a
            className="btn btn-small btn-primary"
            href={whatsappLink("Oi, tudo bem? Queria agendar um horário na Beautique.")}
            target="_blank"
            rel="noreferrer"
          >
            Agendar
          </a>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" className="mobile-nav" aria-label="Menu">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer">
            Instagram {BUSINESS.instagramHandle}
          </a>
        </nav>
      )}
    </header>
  );
}
