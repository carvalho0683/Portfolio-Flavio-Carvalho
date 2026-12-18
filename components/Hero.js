export default function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="container hero__content">
        <div className="hero__text">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            Disponível para novos projetos
          </div>
          <h1 className="hero__title">
            Olá, eu sou <span>Flávio Carvalho</span>
          </h1>
          <p className="hero__subtitle">
            Analista de marketing, designer gráfico e editor de vídeo.
            Transformo ideias em marcas memoráveis com conteúdo, identidade e
            movimento.
          </p>
          <div className="hero__buttons">
            <a href="#trabalho" className="btn btn--primary">
              Ver projetos →
            </a>
            <a href="#contato" className="btn btn--secondary">
              Falar comigo
            </a>
          </div>
        </div>
        <div className="hero__image">
          <div className="hero__image-wrapper">
            <img
              src="/assets/perfil.jpg"
              alt="Flávio Carvalho"
              width="480"
              height="480"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
