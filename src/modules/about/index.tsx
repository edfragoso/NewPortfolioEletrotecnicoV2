import {
  AboutSection,
  AboutContent,
  AboutText,
  AccentText,
  AboutDetails,
  DetailItem,
} from "./styles";

export function About() {
  return (
    <AboutSection id="sobre">
      <AboutContent>
        <div>
          <span className="eyebrow">SOBRE MIM</span>
          <h2>Experiência que constrói conhecimento.</h2>
        </div>

        <AboutText>
          <p>
            Sou profissional da área elétrica, com mais de <AccentText>20 anos
            de experiência</AccentText> em instalações e manutenção elétrica
            industrial. Minha trajetória envolve atuação em sistemas elétricos,
            máquinas, equipamentos e ambientes industriais.
          </p>

          <p>
            Ao longo dessa caminhada, desenvolvi experiência prática na
            identificação e resolução de falhas, manutenção de equipamentos,
            interpretação de circuitos e execução de atividades elétricas.
          </p>

          <p>
            Atualmente, estou ampliando minha formação técnica em
            <AccentText> Eletrotécnica</AccentText>, aprofundando conhecimentos
            e direcionando meu desenvolvimento para sistemas de proteção,
            supervisão e controle, automação e comissionamento de subestações.
          </p>
        </AboutText>
      </AboutContent>

      <AboutDetails>
        <DetailItem>
          <strong>20+</strong>
          <span>Anos de experiência</span>
        </DetailItem>

        <DetailItem>
          <strong>Industrial</strong>
          <span>Área de atuação</span>
        </DetailItem>

        <DetailItem>
          <strong>Eletrotécnica</strong>
          <span>Formação em andamento</span>
        </DetailItem>
      </AboutDetails>
    </AboutSection>
  );
}