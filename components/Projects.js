const projetos = [
  {
    id: "modal-consorti-identidade",
    nome: "Consorti · Identidade Visual",
    categoria: "Identidade visual",
    capa: "/assets/projetos/consorti-design/00-capa.webp",
    alt: "Capa Consorti Identidade Visual",
    ariaLabel: "Ver projeto Consorti Identidade",
  },
  {
    id: "modal-rede-fitness",
    nome: "Rede Fitness · Posicionamento",
    categoria: "Posicionamento de marca",
    capa: "/assets/projetos/rede-fitness/01.webp",
    alt: "Capa Rede Fitness",
    ariaLabel: "Ver projeto Rede Fitness",
  },
  {
    id: "modal-addlife-motion",
    nome: "AddLife · Motion Design",
    categoria: "Vídeo e motion",
    capa: "/assets/projetos/addlife-motion/01.webp",
    alt: "Capa AddLife Motion",
    ariaLabel: "Ver projeto AddLife Motion",
  },
  {
    id: "modal-real-estate-video",
    nome: "Real Estate · Vídeo e Motion",
    categoria: "Conteúdo imobiliário",
    capa: "/assets/projetos/real-estate-video/00-capa.webp",
    alt: "Capa Real Estate Vídeo",
    ariaLabel: "Ver projeto Real Estate",
  },
  {
    id: "modal-carrossel-clinica",
    nome: "Clínica Dr. Alexandre · Carrossel",
    categoria: "Redes sociais",
    capa: "/assets/projetos/carrossel-clinica/01.webp",
    alt: "Capa Carrossel Clínica",
    ariaLabel: "Ver projeto Carrossel Clínica",
  },
  {
    id: "modal-portfolio-flavio",
    nome: "Portfólio Flávio Carvalho",
    categoria: "Portfólio e apresentações",
    capa: "/assets/projetos/portfolio-flavio/00-capa.webp",
    alt: "Capa Portfólio Flávio Carvalho",
    ariaLabel: "Ver projeto Portfólio Flávio Carvalho",
  },
];

export default function Projects({ onOpenModal }) {
  return (
    <section className="secao" id="trabalho" aria-label="Trabalhos">
      <div className="wrap">
        <div className="secao__cabecalho">
          <h2 className="secao__titulo">Trabalho</h2>
          <p className="secao__subtitulo">
            Cada projeto abaixo é um trabalho entregue, com desafio, estratégia
            e resultado. Clique para ver as lâminas dentro deste mesmo site.
          </p>
        </div>

        <ul className="projetos" aria-label="Galeria de projetos">
          {projetos.map((projeto) => (
            <li className="projeto" key={projeto.id}>
              <a
                className="projeto__link"
                href={`#${projeto.id}`}
                aria-label={projeto.ariaLabel}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal(projeto.id);
                }}
              >
                <div className="projeto__capa">
                  <img
                    src={projeto.capa}
                    alt={projeto.alt}
                    loading="lazy"
                    width="1200"
                    height="800"
                  />
                  <span className="projeto__sobreposicao">Ver projeto</span>
                </div>
                <div className="projeto__info">
                  <h3 className="projeto__nome">{projeto.nome}</h3>
                  <span className="projeto__categoria">
                    {projeto.categoria}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
