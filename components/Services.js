"use client";

import { useRef, useState, useEffect } from "react";

const servicos = [
  {
    id: "modal-consorti-identidade",
    titulo: "Identidade Visual · Consorti",
    categoria: "Branding · Papelaria · Redes sociais",
    capa: "/assets/projetos/consorti-design/00-capa.webp",
    alt: "Consorti — Identidade Visual",
    ariaLabel: "Consorti — Identidade Visual",
  },
  {
    id: "modal-rede-fitness",
    titulo: "Posicionamento · Rede Fitness",
    categoria: "Estratégia · Carrosséis · Redes sociais",
    capa: "/assets/projetos/rede-fitness/01.webp",
    alt: "Rede Fitness — Posicionamento",
    ariaLabel: "Rede Fitness — Posicionamento",
  },
  {
    id: "modal-addlife-motion",
    titulo: "Motion Design · AddLife",
    categoria: "Vídeo · Campanha · Redes sociais",
    capa: "/assets/projetos/addlife-motion/01.webp",
    alt: "AddLife — Motion Design",
    ariaLabel: "AddLife — Motion Design",
  },
  {
    id: "modal-real-estate-video",
    titulo: "Conteúdo Imobiliário · Real Estate",
    categoria: "Vídeo · Motion · Captação",
    capa: "/assets/projetos/real-estate-video/00-capa.webp",
    alt: "Real Estate — Vídeo e Motion",
    ariaLabel: "Real Estate — Vídeo e Motion",
  },
  {
    id: "modal-carrossel-clinica",
    titulo: "Carrossel · Clínica Dr. Alexandre",
    categoria: "Instagram · Feed · Stories",
    capa: "/assets/projetos/carrossel-clinica/01.webp",
    alt: "Clínica Dr. Alexandre — Carrossel",
    ariaLabel: "Clínica Dr. Alexandre — Carrossel",
  },
  {
    id: "modal-portfolio-flavio",
    titulo: "Portfólio · Flávio Carvalho",
    categoria: "Editorial · Apresentações · Deck",
    capa: "/assets/projetos/portfolio-flavio/00-capa.webp",
    alt: "Portfólio Flávio Carvalho",
    ariaLabel: "Portfólio Flávio Carvalho",
  },
  {
    id: "modal-olegario-01",
    titulo: "Caso Olegário · 01",
    categoria: "Design editorial · Impresso",
    capa: "/assets/cases/olegario/foto-01.jpg",
    alt: "Olegário — Caso 01",
    ariaLabel: "Olegário — Caso 01",
  },
  {
    id: "modal-olegario-02",
    titulo: "Caso Olegário · 02",
    categoria: "Identidade visual · Impresso",
    capa: "/assets/cases/olegario/foto-02.jpg",
    alt: "Olegário — Caso 02",
    ariaLabel: "Olegário — Caso 02",
  },
  {
    id: "modal-olegario-03",
    titulo: "Caso Olegário · 03",
    categoria: "Campanha · Impresso",
    capa: "/assets/cases/olegario/foto-03.jpg",
    alt: "Olegário — Caso 03",
    ariaLabel: "Olegário — Caso 03",
  },
  {
    id: "modal-olegario-04",
    titulo: "Caso Olegário · 04",
    categoria: "Editorial · Impresso",
    capa: "/assets/cases/olegario/foto-04.jpg",
    alt: "Olegário — Caso 04",
    ariaLabel: "Olegário — Caso 04",
  },
  {
    id: "modal-olegario-05",
    titulo: "Caso Olegário · 05",
    categoria: "Design · Impresso",
    capa: "/assets/cases/olegario/foto-05.jpg",
    alt: "Olegário — Caso 05",
    ariaLabel: "Olegário — Caso 05",
  },
  {
    id: "modal-vimeo",
    titulo: "Vimeo · Vídeos",
    categoria: "Audiovisual · Motion",
    capa: "/assets/thumbs/vimeo-addlife.jpg",
    alt: "Vimeo — Vídeos Flávio Carvalho",
    ariaLabel: "Vimeo — Vídeos Flávio Carvalho",
  },
  {
    id: "modal-youtube",
    titulo: "YouTube · Canal",
    categoria: "Vídeo · Conteúdo",
    capa: "/assets/thumbs/yt-addlife.jpg",
    alt: "YouTube — Canal Flávio Carvalho",
    ariaLabel: "YouTube — Canal Flávio Carvalho",
  },
];

export default function Services({ onOpenModal }) {
  const slideRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = () => {
    const slide = slideRef.current;
    if (!slide) return;
    setCanScrollLeft(slide.scrollLeft > 2);
    setCanScrollRight(
      slide.scrollLeft + slide.clientWidth < slide.scrollWidth - 2,
    );
  };

  useEffect(() => {
    const slide = slideRef.current;
    if (!slide) return;
    slide.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();
    return () => {
      slide.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  const getStep = () => {
    const slide = slideRef.current;
    if (!slide) return 300;
    const card = slide.querySelector(".servico__card");
    if (!card) return slide.clientWidth;
    const style = window.getComputedStyle(
      slide.querySelector(".servicos__track") || slide,
    );
    const gap = parseFloat(style.gap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  const scrollLeft = () => {
    slideRef.current?.scrollBy({ left: -getStep(), behavior: "smooth" });
  };

  const scrollRight = () => {
    slideRef.current?.scrollBy({ left: getStep(), behavior: "smooth" });
  };

  return (
    <section className="secao" id="servicos" aria-label="Serviços">
      <div className="wrap">
        <div className="secao__cabecalho">
          <h2 className="secao__titulo">Serviços</h2>
          <p className="secao__subtitulo">
            Todos os projetos entregues, organizados por área. Passe o mouse
            para ver a prévia e clique para abrir o projeto completo.
          </p>
        </div>

        <div className="servicos__carrossel">
          <button
            className="carrossel__seta carrossel__seta--esq"
            type="button"
            aria-label="Projeto anterior"
            onClick={scrollLeft}
            disabled={!canScrollLeft}
          >
            ←
          </button>

          <div className="servicos__slide" ref={slideRef}>
            <div className="servicos__track">
              {servicos.map((servico) => (
                <a
                  key={servico.id}
                  href={`#${servico.id}`}
                  className="servico__card"
                  aria-label={servico.ariaLabel}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal(servico.id);
                  }}
                >
                  <div className="servico__capa">
                    <img
                      src={servico.capa}
                      alt={servico.alt}
                      width="600"
                      height="400"
                    />
                    <span className="servico__sobre">Ver projeto →</span>
                  </div>
                  <div className="servico__info">
                    <h3 className="servico__titulo">{servico.titulo}</h3>
                    <span className="servico__categoria">
                      {servico.categoria}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <button
            className="carrossel__seta carrossel__seta--dir"
            type="button"
            aria-label="Próximo projeto"
            onClick={scrollRight}
            disabled={!canScrollRight}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
