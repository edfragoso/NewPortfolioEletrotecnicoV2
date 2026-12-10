import {
  SkillsSection,
  SectionHeader,
  SkillsGrid,
  SkillCard,
} from "./styles";

const skills = [
  {
    number: "01",
    title: "Manutenção elétrica industrial",
    description:
      "Manutenção preventiva e corretiva de sistemas elétricos, máquinas e equipamentos industriais.",
  },
  {
    number: "02",
    title: "Comandos elétricos",
    description:
      "Circuitos de força e controle, interpretação de diagramas e sistemas de acionamento.",
  },
  {
    number: "03",
    title: "Instalações elétricas",
    description:
      "Instalações elétricas prediais e industriais, distribuição e infraestrutura elétrica.",
  },
  {
    number: "04",
    title: "Diagnóstico de falhas",
    description:
      "Análise de circuitos, identificação de defeitos e resolução de problemas elétricos.",
  },
  {
    number: "05",
    title: "Testes e comissionamento",
    description:
      "Atividades de verificação, testes funcionais e apoio à entrada em operação de sistemas.",
  },
  {
    number: "06",
    title: "Proteção e controle",
    description:
      "Desenvolvimento técnico direcionado a relés de proteção, supervisão, controle e sistemas de subestações.",
  },
];

export function Skills() {
  return (
    <SkillsSection id="competencias">
      <SectionHeader>
        <span>CONHECIMENTOS TÉCNICOS</span>
        <h2>Competências</h2>
        <p>
          Conhecimentos construídos pela experiência prática e pelo
          desenvolvimento técnico contínuo.
        </p>
      </SectionHeader>

      <SkillsGrid>
        {skills.map((skill) => (
          <SkillCard key={skill.number}>
            <span className="number">{skill.number}</span>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
          </SkillCard>
        ))}
      </SkillsGrid>
    </SkillsSection>
  );
}