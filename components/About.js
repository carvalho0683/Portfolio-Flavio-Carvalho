export default function About() {
  return (
    <section className="section" id="sobre">
      <div className="container about-grid">
        <div className="about__image-wrapper reveal">
          <img
            src="/assets/perfil.jpg"
            alt="Flávio Carvalho — profissional de marketing e design"
            width="600"
            height="800"
          />
          <div className="about__experience">
            <div className="about__experience-num">5+</div>
            <div className="about__experience-label">Anos de experiência</div>
          </div>
        </div>

        <div className="about__content reveal">
          <div className="about__label">Sobre mim</div>
          <h2 className="about__title">Conteúdo, identidade e movimento</h2>
          <p className="about__desc">
            Analista de marketing, designer gráfico e editor de vídeo. Com
            trajetória em agências e atendimento direto a clientes, atuo na
            gestão de contas corporativas, criação de peças para redes sociais,
            vídeos publicitários, diagramação editorial e fechamento de arquivos
            para impressão.
          </p>

          <div className="about__highlights">
            <div className="about__highlight">
              <div className="about__highlight-icon">✓</div>
              <div className="about__highlight-text">
                <strong>Conteúdo e Social Media</strong>
                Planejamento editorial, gestão de Instagram, redação e métricas
                de engajamento.
              </div>
            </div>
            <div className="about__highlight">
              <div className="about__highlight-icon">✓</div>
              <div className="about__highlight-text">
                <strong>Design Gráfico e Editorial</strong>
                Identidade visual, campanhas, diagramação e arquivos para
                impressão.
              </div>
            </div>
            <div className="about__highlight">
              <div className="about__highlight-icon">✓</div>
              <div className="about__highlight-text">
                <strong>Vídeo e Motion</strong>
                Edição publicitária, motion graphics e storytelling visual
                alinhado à marca.
              </div>
            </div>
          </div>

          <a href="#contato" className="btn btn--primary">
            Vamos conversar →
          </a>
        </div>
      </div>
    </section>
  );
}
