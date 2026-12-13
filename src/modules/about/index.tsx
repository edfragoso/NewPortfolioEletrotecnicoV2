

import { useState } from "react";

import {
  AboutSection,
  AboutContent,
  AboutText,
  AccentText,
  AboutDetails,
  DetailItem,
  AboutReadMore,
} from "./styles";

export function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <AboutSection id="sobre">
      <AboutContent>
        <div>
          <span className="eyebrow">SOBRE MIM</span>
          <h2>Experiência que evolui com a tecnologia.</h2>
        </div>

        <AboutText data-expanded={expanded}>
          <p>
            Sou profissional da área elétrica, com mais de{" "}
            <AccentText>20 anos de experiência</AccentText> em instalações e
            manutenção elétrica industrial. Ao longo da minha trajetória,
            desenvolvi conhecimentos práticos em sistemas elétricos, máquinas,
            equipamentos, comandos elétricos e ambientes industriais.
          </p>

          <p>
            Minha atuação é marcada pela identificação e análise de falhas,
            resolução de problemas e busca por soluções técnicas, sempre
            aliando experiência prática, responsabilidade e aprimoramento
            profissional.
          </p>

          <p>
            Atualmente, estou ampliando minha formação por meio do curso de{" "}
            <AccentText>Eletrotécnica</AccentText>, aprofundando conhecimentos
            em sistemas de proteção, supervisão e controle, automação e
            comissionamento de subestações.
          </p>

          <p>
            Paralelamente, venho expandindo meus conhecimentos em{" "}
            <AccentText>programação e desenvolvimento de software</AccentText>,
            trabalhando com tecnologias como React, TypeScript e JavaScript.
            Tenho interesse especial em aplicações que integrem tecnologia,
            automação e sistemas elétricos.
          </p>

          <p>
            Acredito que a experiência prática e o desenvolvimento tecnológico
            podem caminhar juntos na construção de soluções cada vez mais
            eficientes.
          </p>
        </AboutText>

        <AboutReadMore
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? "Leia menos" : "Leia mais..."}
        </AboutReadMore>
      </AboutContent>

      <AboutDetails>
        <DetailItem>
          <strong>20+</strong>
          <span>Anos de experiência profissional</span>
        </DetailItem>

        <DetailItem>
          <strong>Eletrotécnica</strong>
          <span>Formação técnica</span>
        </DetailItem>

        <DetailItem>
          <strong>Tecnologia</strong>
          <span>Desenvolvimento e programação</span>
        </DetailItem>
      </AboutDetails>
    </AboutSection>
  );
}
