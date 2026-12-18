"use client";

import { useRef, useEffect, useCallback } from "react";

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
        alt: "Consorti — Capa",
      },
      {
        src: "/assets/projetos/consorti-design/01.webp",
        alt: "Consorti — Lâmina 1",
      },
      {
        src: "/assets/projetos/consorti-design/02.webp",
        alt: "Consorti — Lâmina 2",
      },
      {
        src: "/assets/projetos/consorti-design/03.webp",
        alt: "Consorti — Lâmina 3",
      },
      {
        src: "/assets/projetos/consorti-design/04.webp",
        alt: "Consorti — Lâmina 4",
      },
      {
        src: "/assets/projetos/consorti-design/05.webp",
        alt: "Consorti — Lâmina 5",
      },
      {
        src: "/assets/projetos/consorti-design/06.webp",
        alt: "Consorti — Lâmina 6",
      },
      {
        src: "/assets/projetos/consorti-design/07.webp",
        alt: "Consorti — Lâmina 7",
      },
    ],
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
      alt: `AddLife — Lâmina ${i + 1}`,
    })),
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
  },
  {
    id: "modal-carrossel-clinica",
    titulo: "Clínica Dr. Alexandre — Carrossel",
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
        alt: "Carrossel — Lâmina 1",
      },
      {
        src: "/assets/projetos/carrossel-clinica/02.webp",
        alt: "Carrossel — Lâmina 2",
      },
      {
        src: "/assets/projetos/carrossel-clinica/03.webp",
        alt: "Carrossel — Lâmina 3",
      },
    ],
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
        alt: "Portfólio — Capa",
      },
      {
        src: "/assets/projetos/portfolio-flavio/01.jpg",
        alt: "Portfólio — Lâmina 1",
      },
      {
        src: "/assets/projetos/portfolio-flavio/02.jpg",
        alt: "Portfólio — Lâmina 2",
      },
      {
        src: "/assets/projetos/portfolio-flavio/03.jpg",
        alt: "Portfólio — Lâmina 3",
      },
      {
        src: "/assets/projetos/portfolio-flavio/04.jpg",
        alt: "Portfólio — Lâmina 4",
      },
      {
        src: "/assets/projetos/portfolio-flavio/05.jpg",
        alt: "Portfólio — Lâmina 5",
      },
      {
        src: "/assets/projetos/portfolio-flavio/06.jpg",
        alt: "Portfólio — Lâmina 6",
      },
    ],
  },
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
      { src: "/assets/cases/olegario/foto-01.jpg", alt: "Olegário 01" },
    ],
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
      { src: "/assets/cases/olegario/foto-02.jpg", alt: "Olegário 02" },
    ],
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
      { src: "/assets/cases/olegario/foto-03.jpg", alt: "Olegário 03" },
    ],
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
      { src: "/assets/cases/olegario/foto-04.jpg", alt: "Olegário 04" },
    ],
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
      { src: "/assets/cases/olegario/foto-05.jpg", alt: "Olegário 05" },
    ],
  },
];

const videosVimeo = [
  {
    data: "https://player.vimeo.com/video/1017710587?autoplay=1",
    thumb: "/assets/thumbs/vimeo-addlife.jpg",
    alt: "Lançamento I Chroma II",
    titulo: "Lançamento I Chroma II — AddLife",
  },
  {
    data: "https://player.vimeo.com/video/805693168?autoplay=1",
    thumb: "/assets/thumbs/vimeo-caparao.jpg",
    alt: "Caparao SOUL",
    titulo: "Caparao SOUL — Imobiliário",
  },
  {
    data: "https://player.vimeo.com/video/805693785?autoplay=1",
    thumb: "/assets/thumbs/vimeo-caparao-story.jpg",
    alt: "Caparao SOUL Story",
    titulo: "Caparao SOUL — Story",
  },
  {
    data: "https://player.vimeo.com/video/805694356?autoplay=1",
    thumb: "/assets/thumbs/vimeo-reels.jpg",
    alt: "Reels Motion",
    titulo: "Reels — Motion",
  },
];

const videosYouTube = [
  {
    data: "https://www.youtube.com/embed/_YKD0LC5TAc?autoplay=1",
    thumb: "/assets/thumbs/yt-addlife.jpg",
    alt: "Demonstração AddLife",
    titulo: "Demonstração — AddLife",
  },
  {
    data: "https://www.youtube.com/embed/mNvHQAthS1M?autoplay=1",
    thumb: "/assets/thumbs/yt-imobiliario.jpg",
    alt: "Motion Imobiliário",
    titulo: "Motion Graphics — Imobiliário",
  },
  {
    data: "https://www.youtube.com/embed/VBu5OkemhLI?autoplay=1",
    thumb: "/assets/thumbs/yt-antares.jpg",
    alt: "Antares Plásticos",
    titulo: "Institucional — Antares",
  },
  {
    data: "https://www.youtube.com/embed/B46Gu92O6E8?autoplay=1",
    thumb: "/assets/thumbs/yt-novembro.jpg",
    alt: "Novembro Azul",
    titulo: "Novembro Azul — Motion",
  },
];

export default function Modals({ openModal, onCloseModal, onOpenVideo }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (openModal) {
      overlay.classList.add("active");
      document.body.style.overflow = "hidden";
    } else {
      overlay.classList.remove("active");
      document.body.style.overflow = "";
    }
  }, [openModal]);

  const handleClose = useCallback(() => {
    document.body.style.overflow = "";
    onCloseModal();
  }, [onCloseModal]);

  const handleBackdrop = useCallback(
    (e) => {
      if (e.target === overlayRef.current) handleClose();
    },
    [handleClose],
  );

  const modalData = modais.find((m) => m.id === openModal);
  const isVimeo = openModal === "modal-vimeo";
  const isYouTube = openModal === "modal-youtube";
  const isVideoModal = isVimeo || isYouTube;

  let titulo = "";
  let categoria = "";
  let desafio = "";
  let entrega = "";
  let resultado = "";
  let galeria = [];
  let videos = [];

  if (modalData) {
    ({ titulo, categoria, desafio, entrega, resultado, galeria } = modalData);
  } else if (isVimeo) {
    titulo = "Vimeo — Vídeos Flávio Carvalho";
    categoria = "Audiovisual · Motion";
    desafio =
      "Canal com seleção de vídeos publicitários, conteúdo institucional e motion design produzidos para clientes e projetos próprios.";
    resultado =
      "Mais de 100 vídeos publicados com foco em storytelling visual e identidade de marca.";
    videos = videosVimeo;
  } else if (isYouTube) {
    titulo = "YouTube — Canal Flávio Carvalho";
    categoria = "Vídeo · Conteúdo";
    desafio =
      "Canal com tutoriais, making-of, cases de projeto e conteúdos sobre design, identidade visual e audiovisual.";
    resultado =
      "Conteúdo regular sobre processos criativos e entregas de projetos.";
    videos = videosYouTube;
  }

  return (
    <div className="modal-overlay" ref={overlayRef} onClick={handleBackdrop}>
      <div className="modal">
        <div className="modal__header">
          <h3 className="modal__title">{titulo}</h3>
          <button
            className="modal__close"
            onClick={handleClose}
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
        <div className="modal__body">
          {galeria.length > 0 && (
            <div className="modal__gallery">
              {galeria.map((img, i) => (
                <img key={i} src={img.src} alt={img.alt} loading="lazy" />
              ))}
            </div>
          )}
          <div className="modal__info">
            <p>
              <strong>Categoria:</strong> {categoria}
            </p>
            <p>
              <strong>{isVideoModal ? "Descrição" : "Desafio"}:</strong>{" "}
              {desafio}
            </p>
            {!isVideoModal && (
              <>
                <p>
                  <strong>Entrega:</strong> {entrega}
                </p>
                <p>
                  <strong>Resultado:</strong> {resultado}
                </p>
              </>
            )}
            {isVideoModal && (
              <div className="video-grid">
                {videos.map((v, i) => (
                  <div
                    key={i}
                    className="video-card"
                    onClick={() => onOpenVideo(v.data)}
                  >
                    <img src={v.thumb} alt={v.alt} />
                    <div className="video-card__play">▶</div>
                    <div className="video-card__title">{v.titulo}</div>
                  </div>
                ))}
              </div>
            )}
            {isVideoModal && (
              <p>
                <strong>Resultado:</strong> {resultado}
              </p>
            )}
            <a
              href="#contato"
              className="btn btn--primary"
              onClick={handleClose}
            >
              Quer um projeto como este?
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
