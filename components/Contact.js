export default function Contact() {
  return (
    <section className="section section--alt" id="contato">
      <div className="container contact-grid">
        <div className="contact__info reveal">
          <div
            className="section__label"
            style={{ justifyContent: "flex-start" }}
          >
            Contato
          </div>
          <h2 className="contact__title">Vamos conversar?</h2>
          <p className="contact__desc">
            Aberto a novos projetos de conteúdo, design e audiovisual. Entre em
            contato e vamos transformar sua ideia em realidade.
          </p>

          <div className="contact__links">
            <a
              href="https://wa.me/5531997662408?text=Olá,%20Flávio!%20Vi%20seu%20portfólio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto."
              className="contact__link"
              target="_blank"
              rel="noopener"
            >
              <div className="contact__link-icon">💬</div>
              <div className="contact__link-info">
                <div className="contact__link-label">WhatsApp</div>
                <div className="contact__link-value">+55 31 99766-2408</div>
              </div>
            </a>
            <a href="mailto:carvalho8304@icloud.com" className="contact__link">
              <div className="contact__link-icon">✉️</div>
              <div className="contact__link-info">
                <div className="contact__link-label">E-mail</div>
                <div className="contact__link-value">
                  carvalho8304@icloud.com
                </div>
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/flaviocarvalho0683"
              className="contact__link"
              target="_blank"
              rel="noopener"
            >
              <div className="contact__link-icon">💼</div>
              <div className="contact__link-info">
                <div className="contact__link-label">LinkedIn</div>
                <div className="contact__link-value">
                  /in/flaviocarvalho0683
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="contact__form-wrapper reveal">
          <h3 className="contact__form-title">Envie uma mensagem</h3>
          <p className="contact__form-subtitle">
            Preencha o formulário e eu retorno o mais rápido possível.
          </p>
          <form action="https://formspree.io/f/xrgvqkqk" method="POST">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nome</label>
                <input
                  type="text"
                  name="nome"
                  className="form-input"
                  placeholder="Seu nome"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">E-mail</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Assunto</label>
              <input
                type="text"
                name="assunto"
                className="form-input"
                placeholder="Assunto da mensagem"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Mensagem</label>
              <textarea
                name="mensagem"
                className="form-textarea"
                placeholder="Conte-me sobre seu projeto..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn btn--primary"
              style={{ width: "100%", justifyContent: "center" }}
            >
              Enviar mensagem →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
