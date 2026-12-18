"use client";

import { useRef, useEffect, useCallback } from "react";

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const FullscreenIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
  </svg>
);

const PlayIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);

/* ========================= DADOS DOS MODAIS ========================= */

const modais = [
  {
    id: "modal-consorti-identidade",
    titulo: "Consorti — Identidade Visual",
    categoria: "Identidade visual",
    desafio:
      "Criar uma identidade visual sólida para a Consorti Precatórios, comunicando confiança e solidez jurídica.",
    entrega:
      "Manual de marca, cartão de visita, papelaria, peças para redes sociais e apresentação institucional.",
    resultado:
      "7 lâminas entregues, alinhamento visual em todos os canais e reposicionamento de marca no mercado jurídico.",
    galeria: [
      {
        src: "/assets/projetos/consorti-design/00-capa.webp",
        alt: "Consorti Identidade — Capa",
      },
      {
        src: "/assets/projetos/consorti-design/01.webp",
        alt: "Consorti Identidade — Lâmina 1",
      },
      {
        src: "/assets/projetos/consorti-design/02.webp",
        alt: "Consorti Identidade — Lâmina 2",
      },
      {
        src: "/assets/projetos/consorti-design/03.webp",
        alt: "Consorti Identidade — Lâmina 3",
      },
      {
        src: "/assets/projetos/consorti-design/04.webp",
        alt: "Consorti Identidade — Lâmina 4",
      },
      {
        src: "/assets/projetos/consorti-design/05.webp",
        alt: "Consorti Identidade — Lâmina 5",
      },
      {
        src: "/assets/projetos/consorti-design/06.webp",
        alt: "Consorti Identidade — Lâmina 6",
      },
      {
        src: "/assets/projetos/consorti-design/07.webp",
        alt: "Consorti Identidade — Lâmina 7",
      },
    ],
    temTelaCheia: false,
  },
  {
    id: "modal-rede-fitness",
    titulo: "Rede Fitness — Posicionamento",
    categoria: "Posicionamento de marca",
    desafio:
      "Posicionar uma rede de academias em mercado competitivo, diferenciando através de comunicação direta e engajadora.",
    entrega:
      "13 lâminas com estratégia de marca, carrosséis para redes sociais, peças promocionais e diretrizes visuais.",
    resultado:
      "Aumento do engajamento nas redes sociais e reconhecimento da marca na região.",
    galeria: Array.from({ length: 13 }, (_, i) => ({
      src: `/assets/projetos/rede-fitness/${String(i + 1).padStart(2, "0")}.webp`,
      alt: `Rede Fitness — Lâmina ${i + 1}`,
    })),
    temTelaCheia: false,
  },
  {
    id: "modal-addlife-motion",
    titulo: "AddLife — Motion Design",
    categoria: "Vídeo e motion",
    desafio:
      "Criar plano de divulgação multi-plataforma para o lançamento do analisador iChroma II da AddLife.",
    entrega:
      "15 lâminas com estratégia de mídia, peças de motion design, vídeos para redes sociais e diretrizes de conteúdo.",
    resultado:
      "Campanha de lançamento executada com identidade coesa em todos os canais digitais.",
    galeria: Array.from({ length: 15 }, (_, i) => ({
      src: `/assets/projetos/addlife-motion/${String(i + 1).padStart(2, "0")}.webp`,
      alt: `AddLife Motion — Lâmina ${i + 1}`,
    })),
    temTelaCheia: false,
  },
  {
    id: "modal-real-estate-video",
    titulo: "Real Estate — Vídeo e Motion",
    categoria: "Conteúdo imobiliário",
    desafio:
      "Produzir vídeos de marketing imobiliário e motion graphics para divulgação de empreendimentos.",
    entrega:
      "6 lâminas com edição de vídeo, motion graphics e peças para redes sociais do setor imobiliário.",
    resultado:
      "Material pronto para captação de leads e divulgação de imóveis em plataformas digitais.",
    galeria: [
      {
        src: "/assets/projetos/real-estate-video/00-capa.webp",
        alt: "Real Estate — Capa",
      },
      {
        src: "/assets/projetos/real-estate-video/01.webp",
        alt: "Real Estate — Lâmina 1",
      },
      {
        src: "/assets/projetos/real-estate-video/02.webp",
        alt: "Real Estate — Lâmina 2",
      },
      {
        src: "/assets/projetos/real-estate-video/03.webp",
        alt: "Real Estate — Lâmina 3",
      },
      {
        src: "/assets/projetos/real-estate-video/04.webp",
        alt: "Real Estate — Lâmina 4",
      },
      {
        src: "/assets/projetos/real-estate-video/05.webp",
        alt: "Real Estate — Lâmina 5",
      },
      {
        src: "/assets/projetos/real-estate-video/06.webp",
        alt: "Real Estate — Lâmina 6",
      },
    ],
    temTelaCheia: false,
  },
  {
    id: "modal-carrossel-clinica",
    titulo: "Clínica Dr. Alexandre Melo — Carrossel",
    categoria: "Redes sociais",
    desafio:
      "Criar carrosséis e peças para Instagram de clínica médica, comunicando profissionalismo e cuidado.",
    entrega:
      "3 lâminas com design de carrossel, peças para feed e stories alinhados à identidade da clínica.",
    resultado:
      "Feed com identidade visual coesa e peças prontas para publicação.",
    galeria: [
      {
        src: "/assets/projetos/carrossel-clinica/01.webp",
        alt: "Carrossel Clínica — Lâmina 1",
      },
      {
        src: "/assets/projetos/carrossel-clinica/02.webp",
        alt: "Carrossel Clínica — Lâmina 2",
      },
      {
        src: "/assets/projetos/carrossel-clinica/03.webp",
        alt: "Carrossel Clínica — Lâmina 3",
      },
    ],
    temTelaCheia: false,
  },
  {
    id: "modal-portfolio-flavio",
    titulo: "Portfólio Flávio Carvalho",
    categoria: "Portfólio e apresentações",
    desafio:
      "Desenvolver portfólio e decks em lâminas para apresentação profissional própria.",
    entrega:
      "7 lâminas com design editorial, estrutura de case e apresentação de trajetória profissional.",
    resultado:
      "Portfólio próprio pronto para apresentação a clientes e parceiros.",
    galeria: [
      {
        src: "/assets/projetos/portfolio-flavio/00-capa.webp",
        alt: "Portfólio Flávio — Capa",
      },
      {
        src: "/assets/projetos/portfolio-flavio/01.jpg",
        alt: "Portfólio Flávio — Lâmina 1",
      },
      {
        src: "/assets/projetos/portfolio-flavio/02.jpg",
        alt: "Portfólio Flávio — Lâmina 2",
      },
      {
        src: "/assets/projetos/portfolio-flavio/03.jpg",
        alt: "Portfólio Flávio — Lâmina 3",
      },
      {
        src: "/assets/projetos/portfolio-flavio/04.jpg",
        alt: "Portfólio Flávio — Lâmina 4",
      },
      {
        src: "/assets/projetos/portfolio-flavio/05.jpg",
        alt: "Portfólio Flávio — Lâmina 5",
      },
      {
        src: "/assets/projetos/portfolio-flavio/06.jpg",
        alt: "Portfólio Flávio — Lâmina 6",
      },
    ],
    temTelaCheia: false,
  },
  /* Olegário 01-05 */
  {
    id: "modal-olegario-01",
    titulo: "Olegário — Caso 01",
    categoria: "Design editorial · Impresso",
    desafio:
      "Desenvolver material editorial para apresentação institucional do caso Olegário.",
    entrega:
      "Diagramação de lâminas, diagramação editorial e arquivos para impressão.",
    resultado:
      "Material pronto para apresentação e impressão, com identidade visual coesa.",
    galeria: [
      {
        src: "/assets/cases/olegario/foto-01.jpg",
        alt: "Olegário Caso 01 — Lâmina 1",
      },
    ],
    temTelaCheia: true,
  },
  {
    id: "modal-olegario-02",
    titulo: "Olegário — Caso 02",
    categoria: "Identidade visual · Impresso",
    desafio:
      "Criar identidade visual para o caso Olegário, aplicada a materiais impressos.",
    entrega:
      "Manual de marca, cartão de visita, papelaria e peças para impressão.",
    resultado:
      "Identidade aplicada com consistência em todos os materiais físicos.",
    galeria: [
      {
        src: "/assets/cases/olegario/foto-02.jpg",
        alt: "Olegário Caso 02 — Lâmina 1",
      },
    ],
    temTelaCheia: true,
  },
  {
    id: "modal-olegario-03",
    titulo: "Olegário — Caso 03",
    categoria: "Campanha · Impresso",
    desafio:
      "Desenvolver campanha impressa para o caso Olegário, com foco em comunicação direta.",
    entrega: "Peças de campanha, anúncios e materiais para impressão.",
    resultado:
      "Campanha executada com identidade coesa e materiais prontos para impressão.",
    galeria: [
      {
        src: "/assets/cases/olegario/foto-03.jpg",
        alt: "Olegário Caso 03 — Lâmina 1",
      },
    ],
    temTelaCheia: true,
  },
  {
    id: "modal-olegario-04",
    titulo: "Olegário — Caso 04",
    categoria: "Editorial · Impresso",
    desafio:
      "Diagramação editorial para o caso Olegário, com foco em leitura agradável e profissional.",
    entrega: "Diagramação de catálogo, apresentação e arquivos para impressão.",
    resultado: "Material editorial pronto para publicação e distribuição.",
    galeria: [
      {
        src: "/assets/cases/olegario/foto-04.jpg",
        alt: "Olegário Caso 04 — Lâmina 1",
      },
    ],
    temTelaCheia: true,
  },
  {
    id: "modal-olegario-05",
    titulo: "Olegário — Caso 05",
    categoria: "Design · Impresso",
    desafio:
      "Desenvolver peças de design para o caso Olegário, com aplicação em materiais físicos.",
    entrega: "Peças gráficas, sinalização e materiais para impressão.",
    resultado: "Peças entregues com identidade visual alinhada à marca.",
    galeria: [
      {
        src: "/assets/cases/olegario/foto-05.jpg",
        alt: "Olegário Caso 05 — Lâmina 1",
      },
    ],
    temTelaCheia: true,
  },
];

/* ========================= MODAIS DE VÍDEO ========================= */

const videosVimeo = [
  {
    data: "https://player.vimeo.com/video/1017710587?autoplay=1",
    thumb: "/assets/thumbs/vimeo-addlife.jpg",
    alt: "Lançamento I Chroma II — AddLife",
    titulo: "Lançamento I Chroma II — AddLife",
    ariaLabel: "Assistir: Lançamento I Chroma II — AddLife",
  },
  {
    data: "https://player.vimeo.com/video/805693168?autoplay=1",
    thumb: "/assets/thumbs/vimeo-caparao.jpg",
    alt: "Caparao SOUL — Empreendimento",
    titulo: "Caparao SOUL — Imobiliário",
    ariaLabel: "Assistir: Caparao SOUL — Empreendimento",
  },
  {
    data: "https://player.vimeo.com/video/805693785?autoplay=1",
    thumb: "/assets/thumbs/vimeo-caparao-story.jpg",
    alt: "Caparao SOUL — Story",
    titulo: "Caparao SOUL — Story",
    ariaLabel: "Assistir: Caparao SOUL — Story",
  },
  {
    data: "https://player.vimeo.com/video/805694356?autoplay=1",
    thumb: "/assets/thumbs/vimeo-reels.jpg",
    alt: "Reels — Motion",
    titulo: "Reels — Motion",
    ariaLabel: "Assistir: Reels — Motion",
  },
];

const videosYouTube = [
  {
    data: "https://www.youtube.com/embed/_YKD0LC5TAc?autoplay=1",
    thumb: "/assets/thumbs/yt-addlife.jpg",
    alt: "Demonstração de Produto AddLife",
    titulo: "Demonstração de Produto — AddLife",
    ariaLabel: "Assistir: Demonstração de Produto AddLife",
  },
  {
    data: "https://www.youtube.com/embed/mNvHQAthS1M?autoplay=1",
    thumb: "/assets/thumbs/yt-imobiliario.jpg",
    alt: "Design e Motion Graphics Imobiliário",
    titulo: "Motion Graphics — Imobiliário",
    ariaLabel: "Assistir: Design e Motion Graphics Imobiliário",
  },
  {
    data: "https://www.youtube.com/embed/VBu5OkemhLI?autoplay=1",
    thumb: "/assets/thumbs/yt-antares.jpg",
    alt: "Vídeo Institucional Antares Plásticos",
    titulo: "Institucional — Antares Plásticos",
    ariaLabel: "Assistir: Vídeo Institucional Antares Plásticos",
  },
  {
    data: "https://www.youtube.com/embed/B46Gu92O6E8?autoplay=1",
    thumb: "/assets/thumbs/yt-novembro.jpg",
    alt: "Novembro Azul — Prevenção",
    titulo: "Novembro Azul — Motion",
    ariaLabel: "Assistir: Novembro Azul — Prevenção",
  },
];

/* ========================= COMPONENTE ========================= */

export default function Modals({ openModal, onCloseModal, onOpenVideo }) {
  const dialogRef = useRef(null);
  const telaCheiaRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (openModal) {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = "hidden";
      }
    } else {
      if (dialog.open) {
        dialog.close();
        document.body.style.overflow = "";
      }
    }
  }, [openModal]);

  const handleClose = useCallback(() => {
    telaCheiaRef.current = false;
    document.body.style.overflow = "";
    onCloseModal();
  }, [onCloseModal]);

  const handleBackdropClick = useCallback(
    (e) => {
      if (e.target === dialogRef.current) {
        handleClose();
      }
    },
    [handleClose],
  );

  const toggleTelaCheia = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.hasAttribute("tela-cheia")) {
      dialog.removeAttribute("tela-cheia");
      telaCheiaRef.current = false;
    } else {
      dialog.setAttribute("tela-cheia", "");
      telaCheiaRef.current = true;
    }
    document.body.style.overflow = "hidden";
  }, []);

  const handleGalleryImageClick = useCallback((img) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute("tela-cheia", "");
    telaCheiaRef.current = true;
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      img.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center",
      });
    }, 100);
  }, []);

  const modalData = modais.find((m) => m.id === openModal);
  const isVideoModal =
    openModal === "modal-vimeo" || openModal === "modal-youtube";

  let modalTitulo = "";
  let modalCategoria = "";
  let modalGaleria = [];
  let modalDesafio = "";
  let modalEntrega = "";
  let modalResultado = "";
  let modalTemTelaCheia = false;

  if (modalData) {
    modalTitulo = modalData.titulo;
    modalCategoria = modalData.categoria;
    modalGaleria = modalData.galeria;
    modalDesafio = modalData.desafio;
    modalEntrega = modalData.entrega;
    modalResultado = modalData.resultado;
    modalTemTelaCheia = modalData.temTelaCheia;
  } else if (openModal === "modal-vimeo") {
    modalTitulo = "Vimeo — Vídeos Flávio Carvalho";
    modalCategoria = "Audiovisual · Motion";
    modalDesafio =
      "Canal com seleção de vídeos publicitários, conteúdo institucional e motion design produzidos para clientes e projetos próprios.";
    modalResultado =
      "Mais de 100 vídeos publicados com foco em storytelling visual e identidade de marca.";
    modalTemTelaCheia = true;
  } else if (openModal === "modal-youtube") {
    modalTitulo = "YouTube — Canal Flávio Carvalho";
    modalCategoria = "Vídeo · Conteúdo";
    modalDesafio =
      "Canal com tutoriais, making-of, cases de projeto e conteúdos sobre design, identidade visual e audiovisual.";
    modalResultado =
      "Conteúdo regular sobre processos criativos e entregas de projetos.";
    modalTemTelaCheia = true;
  }

  const videos =
    openModal === "modal-vimeo"
      ? videosVimeo
      : openModal === "modal-youtube"
        ? videosYouTube
        : [];

  return (
    <dialog
      className="modal-projeto"
      ref={dialogRef}
      onClick={handleBackdropClick}
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
    >
      <div className="modal__conteudo">
        <button
          className="modal__fechar"
          aria-label="Fechar"
          onClick={handleClose}
        >
          <CloseIcon />
        </button>
        {modalTemTelaCheia && (
          <button
            className="modal__tela-cheia"
            aria-label="Tela cheia"
            onClick={toggleTelaCheia}
          >
            <FullscreenIcon />
          </button>
        )}
        <div className="modal__corpo">
          {modalGaleria.length > 0 && (
            <div className="modal__galeria">
              {modalGaleria.map((img, i) => (
                <img
                  key={i}
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width="1200"
                  height="800"
                  onClick={(e) => handleGalleryImageClick(e.target)}
                />
              ))}
            </div>
          )}
          <div className="modal__info">
            <h3>{modalTitulo}</h3>
            <p>
              <strong>Categoria:</strong> {modalCategoria}
            </p>
            <p>
              <strong>{isVideoModal ? "Descrição" : "Desafio"}:</strong>{" "}
              {modalDesafio}
            </p>
            {!isVideoModal && (
              <>
                <p>
                  <strong>Entrega:</strong> {modalEntrega}
                </p>
                <p>
                  <strong>Resultado:</strong> {modalResultado}
                </p>
              </>
            )}
            {isVideoModal && (
              <div className="videos-galeria">
                {videos.map((video, i) => (
                  <button
                    key={i}
                    className="video-card"
                    type="button"
                    data-video={video.data}
                    aria-label={video.ariaLabel}
                    onClick={() => onOpenVideo(video.data)}
                  >
                    <img src={video.thumb} alt={video.alt} />
                    <span className="video-card__play" aria-hidden="true">
                      <PlayIcon />
                    </span>
                    <span className="video-card__titulo">{video.titulo}</span>
                  </button>
                ))}
              </div>
            )}
            {isVideoModal && (
              <p>
                <strong>Resultado:</strong> {modalResultado}
              </p>
            )}
            <a href="#contato" className="btn btn--primario">
              Quer um projeto como este?
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
