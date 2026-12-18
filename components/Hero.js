export default function Hero() {
  return (
    <section className="hero" aria-label="Apresentação">
      <div className="hero__video-wrap">
        <div
          className="hero__video"
          role="img"
          aria-label="Capa de vídeo imobiliário — real estate motion"
        ></div>
        <div className="hero__overlay"></div>
        <div className="hero__grade"></div>
      </div>

      <div className="hero__texto">
        <span className="hero__kicker">Flávio Carvalho</span>
        <h1 className="hero__titulo">Conteúdo, identidade e movimento.</h1>
        <p className="hero__lead">
          Transformo ideias em marcas memoráveis. Do logo reveal ao vídeo
          imobiliário, cada projeto é pensado para comunicar com precisão, ritmo
          e propósito — no digital e no impresso.
        </p>
        <div className="hero__acoes">
          <a href="#trabalho" className="btn btn--primario">
            Ver trabalho real
            <span className="btn__seta" aria-hidden="true">
              →
            </span>
          </a>
          <a href="#contato" className="btn btn--secundario">
            Começar um projeto
          </a>
        </div>
      </div>
    </section>
  );
}
