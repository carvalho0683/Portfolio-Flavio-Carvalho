"use client";

import { useState } from "react";

const projetos = [
  {
    id: "modal-consorti-identidade",
    nome: "Consorti · Identidade Visual",
    categoria: "Branding",
    categoriaLabel: "Identidade Visual",
    desc: "Identidade visual completa para a Consorti Precatórios.",
    capa: "/assets/projetos/consorti-design/00-capa.webp",
    w: 808,
    h: 632,
    alt: "Consorti Identidade Visual",
  },
  {
    id: "modal-rede-fitness",
    nome: "Rede Fitness · Posicionamento",
    categoria: "Branding",
    categoriaLabel: "Posicionamento",
    desc: "Estratégia de marca e carrosséis para rede de academias.",
    capa: "/assets/projetos/rede-fitness/01.webp",
    w: 1400,
    h: 781,
    alt: "Rede Fitness",
  },
  {
    id: "modal-addlife-motion",
    nome: "AddLife · Motion Design",
    categoria: "Video",
    categoriaLabel: "Motion Design",
    desc: "Plano de divulgação multi-plataforma com motion graphics.",
    capa: "/assets/projetos/addlife-motion/01.webp",
    w: 1400,
    h: 991,
    alt: "AddLife Motion",
  },
  {
    id: "modal-real-estate-video",
    nome: "Real Estate · Vídeo",
    categoria: "Video",
    categoriaLabel: "Vídeo Imobiliário",
    desc: "Vídeos de marketing imobiliário e motion graphics.",
    capa: "/assets/projetos/real-estate-video/00-capa.webp",
    w: 1240,
    h: 692,
    alt: "Real Estate Vídeo",
  },
  {
    id: "modal-carrossel-clinica",
    nome: "Clínica Dr. Alexandre · Carrossel",
    categoria: "Social",
    categoriaLabel: "Redes Sociais",
    desc: "Carrosséis e peças para Instagram de clínica médica.",
    capa: "/assets/projetos/carrossel-clinica/01.webp",
    w: 1400,
    h: 991,
    alt: "Carrossel Clínica",
  },
  {
    id: "modal-portfolio-flavio",
    nome: "Portfólio Flávio Carvalho",
    categoria: "Design",
    categoriaLabel: "Portfólio",
    desc: "Design editorial e decks de apresentação profissional.",
    capa: "/assets/projetos/portfolio-flavio/00-capa.webp",
    w: 842,
    h: 596,
    alt: "Portfólio Flávio",
  },
  {
    id: "modal-olegario-01",
    nome: "Caso Olegário · 01",
    categoria: "Design",
    categoriaLabel: "Editorial",
    desc: "Material editorial para apresentação institucional.",
    capa: "/assets/cases/olegario/foto-01.jpg",
    w: 1024,
    h: 1280,
    alt: "Olegário Caso 01",
  },
  {
    id: "modal-olegario-02",
    nome: "Caso Olegário · 02",
    categoria: "Branding",
    categoriaLabel: "Identidade Visual",
    desc: "Identidade visual aplicada a materiais impressos.",
    capa: "/assets/cases/olegario/foto-02.jpg",
    w: 1024,
    h: 1280,
    alt: "Olegário Caso 02",
  },
  {
    id: "modal-vimeo",
    nome: "Vimeo · Vídeos",
    categoria: "Video",
    categoriaLabel: "Audiovisual",
    desc: "32 vídeos publicitários, reels e motion design.",
    capa: "/assets/thumbs/vimeo-addlife.jpg",
    w: 640,
    h: 360,
    alt: "Vimeo Vídeos",
  },
  {
    id: "modal-youtube",
    nome: "YouTube · Canal",
    categoria: "Video",
    categoriaLabel: "Conteúdo",
    desc: "14 vídeos: cases, Novembro Azul, noite italiana e tutoriais.",
    capa: "/assets/thumbs/yt-addlife.jpg",
    w: 480,
    h: 360,
    alt: "YouTube Canal",
  },
];

const categorias = [
  { id: "all", label: "Todos" },
  { id: "Branding", label: "Branding" },
  { id: "Video", label: "Vídeo & Motion" },
  { id: "Social", label: "Redes Sociais" },
  { id: "Design", label: "Design" },
];

export default function Portfolio({ onOpenModal }) {
  const [filtro, setFiltro] = useState("all");

  const filtrados =
    filtro === "all"
      ? projetos
      : projetos.filter((p) => p.categoria === filtro);

  return (
    <section className="section" id="trabalho">
      <div className="container">
        <div className="section__header reveal">
          <div className="section__label">Portfólio</div>
          <h2 className="section__title">Projetos em destaque</h2>
          <p className="section__subtitle">
            Cada projeto é um trabalho entregue, com desafio, estratégia e
            resultado. Clique para ver as lâminas dentro deste mesmo site.
          </p>
        </div>

        <div className="filters reveal">
          {categorias.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn${filtro === cat.id ? " active" : ""}`}
              onClick={() => setFiltro(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtrados.map((projeto) => (
            <div
              key={projeto.id}
              className="portfolio-card reveal"
              onClick={() => onOpenModal(projeto.id)}
            >
              <div
                className="portfolio-card__image"
                style={{ aspectRatio: `${projeto.w} / ${projeto.h}` }}
              >
                <img src={projeto.capa} alt={projeto.alt} loading="lazy" />
                <div className="portfolio-card__overlay">
                  <span className="portfolio-card__view">Ver projeto →</span>
                </div>
              </div>
              <div className="portfolio-card__content">
                <span className="portfolio-card__category">
                  {projeto.categoriaLabel}
                </span>
                <h3 className="portfolio-card__title">{projeto.nome}</h3>
                <p className="portfolio-card__desc">{projeto.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
