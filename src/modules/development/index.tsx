import {
  DevelopmentSection,
  SectionHeader,
  DevelopmentContent,
  FormationCard,
  FormationInfo,
  Workload,
  KnowledgeGrid,
  KnowledgeCard,
  TechnologyList,
  TechnologyTag,
  ClosingText,
  StackGrid,
  StackHeader,
  StackItem,
  StackSection,
} from "./styles";

const knowledgeAreas = [
  {
    number: "01",
    title: "Desenvolvimento Front-end",
    description:
      "Construção de interfaces e aplicações web, com foco na estrutura, apresentação e interatividade.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript"],
  },
  {
    number: "02",
    title: "Estilização e integração",
    description:
      "Organização visual de interfaces e comunicação entre aplicações e serviços.",
    technologies: ["Styled Components", "Axios"],
  },
  {
    number: "03",
    title: "Bancos de dados",
    description:
      "Estudos sobre armazenamento, organização e gerenciamento de informações.",
    technologies: ["Bancos relacionais", "Bancos não relacionais"],
  },
  {
    number: "04",
    title: "Programação Orientada a Objetos",
    description:
      "Estudo de paradigmas e princípios de programação voltados à organização, reutilização e manutenção do código.",
    technologies: [
      "Classes e objetos",
      "Encapsulamento",
      "Abstração",
      "Herança",
      "Polimorfismo",
    ],
  },
];

export function Development() {
  return (
    <DevelopmentSection id="desenvolvimento">
      <SectionHeader>
        <span>FORMAÇÃO COMPLEMENTAR</span>
        <h2>Desenvolvimento e Tecnologia</h2>
        <p>
          Conhecimentos em desenvolvimento de software que complementam minha
          trajetória profissional e ampliam minhas possibilidades de atuação
          tecnológica.
        </p>
      </SectionHeader>

      <DevelopmentContent>
        <FormationCard>
          <FormationInfo>
            <span className="formation-label">FORMAÇÃO CONCLUÍDA</span>

            <h3>Desenvolvimento Full Stack</h3>

            <p>Blue EdTech</p>

            <p className="formation-description">
              Formação em desenvolvimento Full Stack, abrangendo a criação de
              interfaces visuais e interativas (Front-end) e o desenvolvimento
              de aplicações no lado do servidor (Back-end), incluindo lógica de
              programação, integração de APIs e bancos de dados.
            </p>
          </FormationInfo>

          <Workload>
            <strong>1.100+</strong>
            <span>horas de formação</span>
          </Workload>
        </FormationCard>

        <KnowledgeGrid>
          {knowledgeAreas.map((area) => (
            <KnowledgeCard key={area.number}>
              <span className="number">{area.number}</span>

              <h3>{area.title}</h3>

              <p>{area.description}</p>

              <TechnologyList>
                {area.technologies.map((technology) => (
                  <TechnologyTag key={technology}>{technology}</TechnologyTag>
                ))}
              </TechnologyList>
            </KnowledgeCard>
          ))}
        </KnowledgeGrid>
        <StackSection>
          <StackHeader>
            <span>APLICAÇÃO PRÁTICA</span>
            <h3>Tecnologias utilizadas neste portfólio</h3>
            <p>
              Ferramentas e tecnologias aplicadas na construção desta aplicação
              web.
            </p>
          </StackHeader>

          <StackGrid>
            {[
              { name: "React", description: "Construção de interfaces" },
              {
                name: "TypeScript",
                description: "Tipagem e organização do código",
              },
              {
                name: "Vite",
                description: "Ambiente de desenvolvimento e build",
              },
              {
                name: "Styled Components",
                description: "Estilização dos componentes",
              },
              { name: "Git", description: "Controle de versão" },
              { name: "GitHub", description: "Gerenciamento do repositório" },
              { name: "Netlify", description: "Hospedagem e publicação" },
            ].map((technology) => (
              <StackItem key={technology.name}>
                <strong>{technology.name}</strong>
                <span>{technology.description}</span>
              </StackItem>
            ))}
          </StackGrid>
        </StackSection>

        <ClosingText>
          Meu interesse está em ampliar a aplicação desses conhecimentos em
          projetos que aproximem desenvolvimento de software, automação e
          engenharia elétrica.
        </ClosingText>
      </DevelopmentContent>
    </DevelopmentSection>
  );
}
