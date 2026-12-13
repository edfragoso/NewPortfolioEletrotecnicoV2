
import { useState } from "react";
import type { MouseEvent } from "react";

import { projects, type Project } from "../../data/project";

import {
  ProjectsSection,
  SectionHeader,
  ProjectsGrid,
  ProjectCard,
  ProjectNumber,
  ProjectCategory,
  ProjectDescription,
  ProjectFooter,
  ProjectFooterContent,
  ProjectStatus,
  ProjectTags,
  ProjectExternalButton,
  ExternalModalOverlay,
  ExternalModalContent,
  ExternalModalIcon,
  ExternalModalActions,
  ExternalModalButton,
} from "./styles";

export function Projects() {
  const [selectedLink, setSelectedLink] =
    useState<NonNullable<Project["externalLinks"]>[number] | null>(null);

  const handleConfirm = () => {
    if (!selectedLink) return;

    window.open(
      selectedLink.url,
      "_blank",
      "noopener,noreferrer"
    );

    setSelectedLink(null);
  };

  const handleCancel = () => {
    setSelectedLink(null);
  };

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
        {projects.map((project: Project) => (
          <ProjectCard key={project.number}>
            <ProjectNumber>
              {project.number}
            </ProjectNumber>

            <ProjectCategory>
              {project.category}
            </ProjectCategory>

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
              <ProjectFooterContent>
                <ProjectStatus>
                  {project.status}
                </ProjectStatus>

                {project.externalLinks?.map((link, index) => (
                  <ProjectExternalButton
                    key={`${project.number}-${index}`}
                    type="button"
                    onClick={() => setSelectedLink(link)}
                  >
                    {link.label ?? "Acessar projeto"}

                    <span aria-hidden="true">↗</span>
                  </ProjectExternalButton>
                ))}
              </ProjectFooterContent>
            </ProjectFooter>
          </ProjectCard>
        ))}
      </ProjectsGrid>

      {selectedLink && (
        <ExternalModalOverlay onClick={handleCancel}>
          <ExternalModalContent
            role="dialog"
            aria-modal="true"
            aria-labelledby="external-modal-title"
            onClick={(event: MouseEvent<HTMLDivElement>) =>
              event.stopPropagation()
            }
          >
            <ExternalModalIcon>
              ↗
            </ExternalModalIcon>

            <h3 id="external-modal-title">
              Acessar aplicação externa
            </h3>

            <p>
              Você está prestes a sair do portfólio e acessar
              outra aplicação, hospedada em um endereço externo.
            </p>

            <p>
              Link selecionado: <strong>{selectedLink.label ?? "Acessar projeto"}</strong>
            </p>

            <p>Deseja continuar?</p>

            <ExternalModalActions>
              <ExternalModalButton
                type="button"
                onClick={handleCancel}
              >
                Não, voltar
              </ExternalModalButton>

              <ExternalModalButton
                type="button"
                $primary
                onClick={handleConfirm}
              >
                Sim, continuar ↗
              </ExternalModalButton>
            </ExternalModalActions>
          </ExternalModalContent>
        </ExternalModalOverlay>
      )}
    </ProjectsSection>
  );
}
