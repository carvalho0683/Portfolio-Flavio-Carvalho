const servicos = [
  {
    icon: "🎨",
    titulo: "Identidade Visual",
    desc: "Criação de logotipos, manuais de marca, papelaria e aplicações para todos os canais.",
  },
  {
    icon: "📱",
    titulo: "Social Media",
    desc: "Planejamento editorial, gestão de Instagram, carrosséis, stories e métricas de engajamento.",
  },
  {
    icon: "🎬",
    titulo: "Vídeo & Motion",
    desc: "Edição publicitária, motion graphics, vídeos institucionais e storytelling visual.",
  },
  {
    icon: "📝",
    titulo: "Design Editorial",
    desc: "Diagramação de revistas, catálogos, apresentações e arquivos prontos para impressão.",
  },
  {
    icon: "📊",
    titulo: "Marketing Digital",
    desc: "Estratégia de conteúdo, gestão de contas corporativas e campanhas de divulgação.",
  },
  {
    icon: "💻",
    titulo: "Web Design",
    desc: "Landing pages, sites institucionais e portfólios com foco em conversão e experiência.",
  },
];

export default function Services() {
  return (
    <section className="section section--alt" id="servicos">
      <div className="container">
        <div className="section__header reveal">
          <div className="section__label">Serviços</div>
          <h2 className="section__title">O que eu faço</h2>
          <p className="section__subtitle">
            Soluções completas em conteúdo, design e audiovisual para marcas que
            querem ser lembradas.
          </p>
        </div>

        <div className="services-grid">
          {servicos.map((servico, i) => (
            <div
              key={i}
              className="service-card reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="service-card__icon">{servico.icon}</div>
              <h3 className="service-card__title">{servico.titulo}</h3>
              <p className="service-card__desc">{servico.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
