
import {
  ProjectsSection,
  SectionHeader,
  ProjectsGrid,
  ProjectCard,
  ProjectNumber,
  ProjectCategory,
  ProjectDescription,
  ProjectFooter,
  ProjectStatus,
  ProjectTags,
} from "./styles";

const projects = [
  {
    number: "01",
    category: "ESTUDO TÉCNICO",
    title: "Redes de distribuição elétrica",
    description:
      "Estudo técnico de uma rede de distribuição em média tensão, contemplando derivação em T, transformador de 112,5 kVA, tensão primária de 23 kV e secundária de 220/127 V. Desenvolvimento de representação técnica e identificação dos componentes da estrutura.",
    status: "Estudo técnico",
    tags: ["23 kV", "112,5 kVA", "220/127 V", "Distribuição"],
  },
  {
    number: "02",
    category: "SOFTWARE • ENGENHARIA ELÉTRICA",
    title: "SubstationLab",
    description:
      "Conceito de uma plataforma modular para simulação, testes e análise de equipamentos de subestações. Prevê módulos para TCs e TPs, transformadores, disjuntores, relés de proteção, comunicação IEC 61850, ensaios, oscilografia e supervisão.",
    status: "Planejamento",
    tags: ["SPCS", "IEC 61850", "Proteção", "Supervisão"],
  },
  {
    number: "03",
    category: "SOFTWARE • AUTOMAÇÃO",
    title: "Home Automation / Jarvis",
    description:
      "Projeto de automação residencial modular, integrando interface de controle, ESP32, relés e sensores. A proposta contempla controle de iluminação, monitoramento de ambientes e integração futura com assistente de voz.",
    status: "Em desenvolvimento",
    tags: ["React", "TypeScript", "ESP32", "Automação"],
  },
];

export function Projects() {
  return (
    <ProjectsSection id="projetos">
      <SectionHeader>
        <span>PORTFÓLIO TÉCNICO</span>
        <h2>Projetos e estudos</h2>
        <p>
          Aplicação prática de conhecimentos, desenvolvimento de soluções
          e exploração de novas tecnologias na área elétrica.
        </p>
      </SectionHeader>

      <ProjectsGrid>
        {projects.map((project) => (
          <ProjectCard key={project.number}>
            <ProjectNumber>{project.number}</ProjectNumber>

            <ProjectCategory>{project.category}</ProjectCategory>

            <h3>{project.title}</h3>

            <ProjectDescription>
              {project.description}
            </ProjectDescription>

            <ProjectTags>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </ProjectTags>

            <ProjectFooter>
              <ProjectStatus>{project.status}</ProjectStatus>
            </ProjectFooter>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </ProjectsSection>
  );
}
