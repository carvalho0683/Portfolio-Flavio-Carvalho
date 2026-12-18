"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-head">
      <div className="wrap site-head__inner">
        <a className="site-logo" href="#topo">
          Flávio Carvalho
        </a>
        <nav
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Navegação principal"
        >
          <a href="#trabalho" onClick={closeMenu}>
            Trabalho
          </a>
          <a href="#servicos" onClick={closeMenu}>
            Serviços
          </a>
          <a href="#sobre" onClick={closeMenu}>
            Sobre
          </a>
          <a href="#contato" onClick={closeMenu}>
            Contato
          </a>
        </nav>
        <button
          className="menu-btn"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={toggleMenu}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
