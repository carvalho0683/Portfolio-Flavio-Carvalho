"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [ano, setAno] = useState("");

  useEffect(() => {
    setAno(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="site-foot" aria-label="Rodapé">
      <div className="wrap">
        <div className="foot__esquerda">
          <p>
            <strong>Flávio Carvalho</strong> — conteúdo, identidade e movimento.
          </p>
          <p
            style={{ fontSize: "0.8rem", color: "var(--stone)", marginTop: 6 }}
          >
            Projetos reais entregues com estratégia, design e execução técnica.
          </p>
        </div>
        <div className="foot__direita">
          <p style={{ fontSize: "0.8rem", color: "var(--stone)", margin: 0 }}>
            © {ano} Flávio Carvalho. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
