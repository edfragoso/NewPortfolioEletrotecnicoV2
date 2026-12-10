import {
  ExperienceSection,
  SectionHeader,
  ExperienceList,
  ExperienceItem,
} from "./styles";

const areas = [
  {
    period: "EXPERIÊNCIA PRÁTICA",
    title: "Manutenção elétrica industrial",
    description:
      "Atuação em manutenção de máquinas e equipamentos, identificação de falhas e intervenções em sistemas elétricos industriais.",
  },
  {
    period: "EXPERIÊNCIA PRÁTICA",
    title: "Comandos e circuitos elétricos",
    description:
      "Trabalho com circuitos de força, controle e distribuição, interpretação de diagramas e sistemas de acionamento.",
  },
  {
    period: "EXPERIÊNCIA PRÁTICA",
    title: "Instalações elétricas",
    description:
      "Experiência em instalações prediais e industriais, infraestrutura e sistemas de distribuição elétrica.",
  },
  {
    period: "DESENVOLVIMENTO TÉCNICO",
    title: "Proteção, supervisão e controle",
    description:
      "Aprofundamento de conhecimentos em proteção de sistemas elétricos, relés, automação e tecnologias aplicadas a subestações.",
  },
];

export function Experience() {
  return (
    <ExperienceSection id="experiencia">
      <SectionHeader>
        <span>TRAJETÓRIA PROFISSIONAL</span>
        <h2>Experiência e evolução</h2>
        <p>
          Uma trajetória construída na prática, acompanhada de atualização
          profissional e novos objetivos técnicos.
        </p>
      </SectionHeader>

      <ExperienceList>
        {areas.map((area, index) => (
          <ExperienceItem key={area.title}>
            <div className="timeline">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div />
            </div>

            <div className="content">
              <span className="period">{area.period}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </div>
          </ExperienceItem>
        ))}
      </ExperienceList>
    </ExperienceSection>
  );
}