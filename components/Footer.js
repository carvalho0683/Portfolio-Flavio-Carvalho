"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [ano, setAno] = useState("");

  useEffect(() => {
    setAno(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          Flávio<span>.</span>
        </div>
        <div className="footer__copy">
          © {ano} Flávio Carvalho. Todos os direitos reservados.
        </div>
        <div className="footer__socials">
          <a
            href="https://www.linkedin.com/in/flaviocarvalho0683"
            className="footer__social"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
          >
            in
          </a>
          <a
            href="https://www.behance.net/flaviocarvalho06"
            className="footer__social"
            target="_blank"
            rel="noopener"
            aria-label="Behance"
          >
            Be
          </a>
          <a
            href="https://vimeo.com/user169325354"
            className="footer__social"
            target="_blank"
            rel="noopener"
            aria-label="Vimeo"
          >
            Vi
          </a>
        </div>
      </div>
    </footer>
  );
}
