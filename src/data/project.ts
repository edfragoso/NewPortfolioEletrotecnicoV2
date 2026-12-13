
export interface Project {
  number: string;
  category: string;
  title: string;
  description: string;
  status: string;
  tags: string[];

   externalLinks?: {
    url: string;
    label?: string;
  }[];
}

export const projects: Project[] = [
  {
    number: "01",
    category: "ESTUDO TÉCNICO",
    title: "Redes de distribuição elétrica",
    description:
      "Estudo técnico de uma rede de distribuição em média tensão, contemplando derivação em T, transformador de 112,5 kVA, tensão primária de 23 kV e secundária de 220/127 V. Desenvolvimento de representação técnica e identificação dos componentes da estrutura.",
    status: "Projeto acadêmico",
    tags: ["23 kV", "112,5 kVA", "220/127 V", "Distribuição"],
  },
  {
  number: "02",
  category: "PROJETO • INSTALAÇÕES INDUSTRIAIS",
  title: "Projeto elétrico industrial",
  description:
    "Desenvolvimento de projeto de instalações elétricas para uma edificação industrial, contemplando sistemas de força, lógica e rede estabilizada. A atividade envolveu a elaboração do memorial descritivo, levantamento e organização das demandas de carga, definição dos critérios de distribuição elétrica e representação técnica do projeto em AutoCAD, incluindo entrada de energia, transformador, QGBT, Busway e quadros de distribuição dos setores.",
  status: "Projeto acadêmico",
  tags: [
    "AutoCAD",
    "Memorial descritivo",
    "500 kVA",
    "QGBT",
    "Busway 800 A",
    "Instalações industriais",
  ],
},
{
  number: "03",
  category: "PROJETO • LUMINOTÉCNICA",
  title: "Projeto luminotécnico industrial",
  description:
    "Desenvolvimento de estudo luminotécnico para a mesma edificação industrial utilizada no projeto de instalações elétricas. A atividade contemplou a análise dos ambientes, levantamento de dimensões, definição dos planos de trabalho, cálculos de iluminação, determinação da quantidade de luminárias e distribuição dos pontos de iluminação, buscando atender aos níveis de iluminância estabelecidos para cada ambiente.",
  status: "Projeto acadêmico",
  tags: [
    "Luminotécnica",
    "Cálculo de iluminância",
    "Distribuição de luminárias",
    "Eficiência luminosa",
    "Instalações industriais",
  ],
},
  {
    number: "04",
    category: "SOFTWARE • ENGENHARIA ELÉTRICA",
    title: "SubstationLab",
    description:
      "Conceito de uma plataforma modular para simulação, testes e análise de equipamentos de subestações. Prevê módulos para TCs e TPs, transformadores, disjuntores, relés de proteção, comunicação IEC 61850, ensaios, oscilografia e supervisão.",
    status: "Planejamento",
    tags: ["SPCS", "IEC 61850", "Proteção", "Supervisão"],
  },
  {
  number: "05",
  category: "SOFTWARE • AUTOMAÇÃO",
  title: "Home Automation / Jarvis",
  description:
    "Projeto de automação residencial modular, integrando interface de controle, ESP32, relés e sensores. A proposta contempla controle de iluminação, monitoramento de ambientes e integração futura com assistente de voz.",
  status: "Em desenvolvimento",
  tags: ["React", "TypeScript", "ESP32", "Automação"],

  externalLinks: [
    {
      url: "https://automhome.netlify.app/",
      label: "Acessar aplicação",
    },
    {
      url: "https://github.com/edfragoso/home-automation/blob/main/README.md",
      label: "Documentação técnica",
    },
  ],
},
];

