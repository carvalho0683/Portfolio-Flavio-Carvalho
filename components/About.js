export default function About() {
  return (
    <section className="secao" id="sobre" aria-label="Sobre o profissional">
      <div className="wrap sobre__grid">
        <div className="sobre__texto">
          <h2 className="secao__titulo">Sobre Flávio Carvalho</h2>
          <p className="sobre__lead">
            Analista de marketing, designer gráfico e editor de vídeo. Meu
            trabalho une conteúdo, identidade e movimento para marcas que
            precisam ser lembradas.
          </p>
          <p className="sobre__corpo">
            Com trajetória em agências e atendimento direto a clientes, atuo na
            gestão de contas corporativas, criação de peças para redes sociais,
            vídeos publicitários, diagramação editorial e fechamento de arquivos
            para impressão. Cada projeto começa com um desafio real e segue com
            estratégia, design e execução técnica até a entrega final.
          </p>
          <ul className="sobre__destaques">
            <li>
              <strong>Conteúdo e social media:</strong> planejamento editorial,
              gestão de Instagram, redação e métricas de engajamento.
            </li>
            <li>
              <strong>Design gráfico e editorial:</strong> identidade visual,
              campanhas, diagramação e arquivos para impressão.
            </li>
            <li>
              <strong>Vídeo e motion:</strong> edição publicitária, motion
              graphics e storytelling visual alinhado à marca.
            </li>
          </ul>
        </div>
        <div className="sobre__imagem">
          <img
            src="/assets/perfil.jpg"
            alt="Flávio Carvalho — profissional de marketing e design"
            width="600"
            height="800"
          />
        </div>
      </div>
    </section>
  );
}
