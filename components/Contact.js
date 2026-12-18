export default function Contact() {
  return (
    <section className="secao" id="contato" aria-label="Contato">
      <div className="wrap contato__conteudo">
        <h2 className="secao__titulo">Vamos conversar?</h2>
        <p className="contato__texto">
          Aberto a novos projetos de conteúdo, design e audiovisual.
        </p>
        <div className="contato__botoes">
          <a
            href="https://wa.me/5531997662408?text=Ol%C3%A1%2C%20Fl%C3%A1vio!%20Vi%20seu%20portf%C3%B2lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto."
            className="btn btn--primario"
            target="_blank"
            rel="noopener"
          >
            Falar pelo WhatsApp
            <span className="btn__seta" aria-hidden="true">
              →
            </span>
          </a>
          <a
            href="mailto:carvalho8304@icloud.com?subject=Contato%20pelo%20portf%C3%B2lio%20%E2%80%94%20novo%20projeto"
            className="btn btn--secundario"
          >
            carvalho8304@icloud.com
          </a>
        </div>
        <ul className="contato__social">
          <li>
            <a
              href="https://www.linkedin.com/in/flaviocarvalho0683"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://www.behance.net/flaviocarvalho06"
              target="_blank"
              rel="noopener"
            >
              Behance
            </a>
          </li>
          <li>
            <a
              href="https://vimeo.com/user169325354"
              target="_blank"
              rel="noopener"
            >
              Vimeo
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
