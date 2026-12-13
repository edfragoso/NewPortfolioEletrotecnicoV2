
import {
  EducationSection,
  SectionHeader,
  EducationGrid,
  EducationCard,
  EducationType,
  EducationList,
} from "./styles";

const certifications = [
  "Sistema de proteção, controle e supervisão (SPCS) - Em andamento",
  "Desenvolvimento FullStack - BlueEdTech",
  "Instalações Elétricas — SENAI-RS",
  "NR10 — SENAI Lajeado",
  "NR10 Reciclagem — Prime Cursos",
  "NR10 SEP — UNOVA",
  
];

export function Education() {
  return (
    <EducationSection id="formacao">
      <SectionHeader>
        <span>FORMAÇÃO E CAPACITAÇÃO</span>
        <h2>Conhecimento em evolução</h2>
        <p>
          Formação técnica e capacitações voltadas à segurança,
          instalações e sistemas elétricos.
        </p>
      </SectionHeader>

      <EducationGrid>
        <EducationCard>
          <EducationType>FORMAÇÃO TÉCNICA</EducationType>
          <h3>Técnico em Eletrotécnica</h3>
          <p className="institution">Escola Técnica Estadual Parobé</p>
          {/*<p>
            Formação em andamento, com conclusão das disciplinas prevista
            para dezembro de 2026 e estágio curricular pendente.
          </p>
          <span className="status">Em andamento</span>*/}
        </EducationCard>

        <EducationCard>
          <EducationType>CAPACITAÇÕES</EducationType>
          <h3>Cursos e treinamentos</h3>

          <EducationList>
            {certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </EducationList>
        </EducationCard>
      </EducationGrid>
    </EducationSection>
  );
}
