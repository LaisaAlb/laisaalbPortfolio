import { Baby, Search, Brain, Scale, FileText } from "lucide-react"
import Apae from "../assets/images/projects/apae.png"
import VistoriaSoftware from "../assets/images/projects/vistoriasSoftware.png"
import Siagi from "../assets/images/projects/siagi.png"
import ReactiveForms from "../assets/images/projects/reactiveForms.png"
import AgendaAI from "../assets/images/projects/AgendaAI.png"

export const projects = [
  {
    id: 1,
    title: "APAE - LTD - UNIFAVIP",
    emoji: Baby,
    image: Apae,
    summary:
      "Projeto de tecnologia assistiva desenvolvido para apoiar crianças com deficiência intelectual e múltipla por meio de atividades interativas voltadas ao desenvolvimento cognitivo e motor.",
    description:
      "Projeto acadêmico desenvolvido em parceria com a APAE com o objetivo de utilizar tecnologia como apoio ao desenvolvimento de crianças com deficiência intelectual e múltipla. A solução reúne atividades interativas voltadas a habilidades cognitivas e motoras, considerando acessibilidade, simplicidade de interação e adequação da interface ao público atendido. O projeto também proporcionou contato com um contexto real de uso, reforçando a importância de desenvolver experiências digitais a partir das necessidades dos usuários.",
    features: [
      "Desenvolvimento de atividades interativas voltadas ao desenvolvimento cognitivo e motor.",
      "Construção de interfaces considerando princípios de acessibilidade e facilidade de utilização.",
      "Desenvolvimento colaborativo e versionamento do projeto utilizando Git e GitHub.",
    ],
    techs: ["HTML", "CSS", "JavaScript", "Acessibilidade", "UX/UI", "GIT | GitHub"],
    github: "https://github.com/KelvinGuimaraes/APAE--V3",
  },
  {
    id: 2,
    title: "Vistoria Software",
    emoji: Search,
    image: VistoriaSoftware,
    summary:
      "Plataforma full-stack para gerenciamento de vistorias veiculares, reunindo autenticação, controle de status, aprovações, validações e integração entre aplicação web, API e banco de dados.",
    description:
      "Sistema full-stack desenvolvido para centralizar e organizar o processo de gestão de vistorias veiculares. A aplicação permite acompanhar diferentes etapas de uma vistoria, controlar status e fluxos de aprovação, autenticar usuários e estruturar informações operacionais de forma consistente. O projeto foi desenvolvido com separação entre front-end e back-end, validação de dados, autenticação baseada em JWT e persistência em banco PostgreSQL, explorando uma arquitetura organizada em camadas.",
    features: [
      "Desenvolvimento do front-end utilizando React, TypeScript e Tailwind CSS.",
      "Criação de formulários tipados e validações utilizando React Hook Form e Zod.",
      "Desenvolvimento e integração com API utilizando Node.js, Fastify e Prisma.",
      "Implementação de autenticação e autorização utilizando JWT.",
      "Modelagem e persistência de dados utilizando PostgreSQL.",
    ],
    techs: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "Node.js",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Arquitetura em camadas",
    ],
    github: "https://github.com/LaisaAlb/vistorias-software",
  },
  {
    id: 3,
    title: "AGENDA AI",
    emoji: Brain,
    image: AgendaAI,
    video: "https://github.com/ErnandyLucena/devmobile",
    summary:
      "Aplicação mobile para apoiar profissionais de saúde na organização de pacientes, consultas e agendamentos, combinando experiência mobile, Firebase e recursos de inteligência artificial.",
    description:
      "Aplicação mobile desenvolvida em equipe para auxiliar profissionais de saúde na organização da rotina de atendimento, concentrando informações sobre pacientes, consultas e agendamentos em uma experiência mobile. O projeto também explorou o uso de inteligência artificial como apoio às atividades do usuário. Minha atuação esteve principalmente no desenvolvimento da interface, construção da experiência de uso e integração da aplicação com os serviços do Firebase.",
    features: [
      "Desenvolvimento das principais interfaces da aplicação utilizando React Native.",
      "Construção e melhoria dos fluxos de navegação e experiência do usuário.",
      "Integração da aplicação com serviços do Firebase.",
      "Participação nas decisões de interface e organização das funcionalidades mobile.",
    ],
    techs: [
      "React Native",
      "TypeScript",
      "Firebase",
      "Inteligência Artificial",
      "UX/UI",
      "GIT | GitHub",
    ],
    github: "https://github.com/seu-repo/agenda-ai",
  },
  {
    id: 5,
    title: "SIAGI",
    emoji: Scale,
    image: Siagi,
    summary:
      "Plataforma da Direito Ágil para gestão de atendimentos, casos e redes de proteção. Atuo transformando regras de negócio e necessidades dos usuários em funcionalidades, integrações e melhorias de UX.",
    description:
      "O SIAGI é uma plataforma profissional desenvolvida pela Direito Ágil para apoiar organizações e serviços ligados à gestão pública, atendimento e redes de proteção. Atuo diretamente na evolução do produto, transformando necessidades dos usuários e regras de negócio em soluções dentro da aplicação. Minha atuação envolve desenvolvimento de funcionalidades, integração com APIs, arquitetura de componentes, manutenção de fluxos complexos e melhoria contínua da experiência de uso em módulos como atendimentos, gestão de casos, banco de pessoas, agendamentos e rede de enfrentamento.",
    features: [
      "Desenvolvimento e evolução de funcionalidades em diferentes módulos da plataforma.",
      "Transformação de regras de negócio complexas em fluxos e interfaces funcionais.",
      "Integração do front-end Angular com APIs REST.",
      "Desenvolvimento de componentes reutilizáveis e organização da arquitetura da aplicação.",
      "Construção e manutenção de módulos de atendimentos, casos, banco de pessoas e agendamentos.",
      "Desenvolvimento de funcionalidades relacionadas à rede de enfrentamento e serviços públicos.",
      "Melhorias contínuas de usabilidade, acessibilidade e experiência dos usuários.",
    ],
    techs: [
      "Angular",
      "TypeScript",
      "SCSS",
      "Angular Material",
      "RxJS",
      "REST API",
      "Arquitetura de Componentes",
      "UX/UI",
      "Regras de Negócio",
      "GIT | GitHub",
    ],
  },
  {
    id: 6,
    title: "REACTIVE FORMS",
    emoji: FileText,
    image: ReactiveForms,
    summary:
      "Laboratório desenvolvido em Angular para explorar Reactive Forms, formulários dinâmicos, validações, estados e estratégias para construção de formulários mais escaláveis e manuteníveis.",
    description:
      "Projeto técnico criado para aprofundar conhecimentos sobre Reactive Forms no Angular por meio da implementação de formulários com diferentes níveis de complexidade. A aplicação explora criação e manipulação de controles, validações, formulários dinâmicos e gerenciamento de estados, servindo como laboratório para estudar estratégias utilizadas na construção de formulários mais organizados, reutilizáveis e fáceis de manter.",
    features: [
      "Criação de formulários utilizando Reactive Forms.",
      "Implementação de validações e gerenciamento de estados dos campos.",
      "Construção de estruturas de formulário dinâmicas.",
      "Exploração de estratégias para organização e reutilização de formulários Angular.",
    ],
    techs: ["Angular v17", "TypeScript", "Reactive Forms"],
    github: "https://github.com/LaisaAlb/project-reactive-form",
  },
]