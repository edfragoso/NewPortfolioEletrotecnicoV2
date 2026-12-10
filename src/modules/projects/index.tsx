import { projects } from "../../data/project";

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
        {projects.map((project: {
          number: string;
          category: string;
          title: string;
          description: string;
          tags: string[];
          status: string;
        }) => (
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
