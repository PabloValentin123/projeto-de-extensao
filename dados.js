// dados.js - Meta 2: informações validadas organizadas para uso no portal.
// Exemplo de filtro por categoria:
//   canais.filter(c => c.categoria.includes("Racismo"))
 
const canais = [
  {
    id: 1,
    titulo: "Ligue 180 - Central de Atendimento à Mulher",
    categoria: ["Feminicídio", "Transfobia", "Assédio sexual"],
    descricao: "Acolhe, orienta e registra denúncias de violência contra a mulher. Gratuito, sigiloso e 24 horas. Também atende por WhatsApp: (61) 9610-0180.",
    numero: "180",
    link: "https://www.gov.br/pt-br/servicos/denunciar-e-buscar-ajuda-a-vitimas-de-violencia-contra-mulheres"
  },
  {
    id: 2,
    titulo: "Disque 100 - Disque Direitos Humanos",
    categoria: ["Homofobia", "Transfobia", "Racismo", "Racismo religioso", "Capacitismo"],
    descricao: "Recebe denúncias de violações de direitos humanos. Gratuito, 24 horas, aceita denúncia anônima. Também atende por WhatsApp: (61) 99611-0100.",
    numero: "100",
    link: "https://www.gov.br/pt-br/servicos/denunciar-violacao-de-direitos-humanos"
  },
  {
    id: 3,
    titulo: "190 - Polícia Militar (emergência)",
    categoria: ["Feminicídio", "Homofobia", "Transfobia", "Racismo", "Racismo religioso"],
    descricao: "Para risco imediato ou crime em andamento. Complementa os outros canais, não os substitui. Funciona 24 horas.",
    numero: "190",
    link: "https://www.gov.br/mulheres/pt-br/central-de-conteudos/noticias/2026/agosto-defeso-eleitoral/especial-lei-maria-da-penha-como-funciona-a-central-de-atendimento-a-mulher-ligue-180"
  },
  {
    id: 4,
    titulo: "Rede de atendimento à mulher (DEAM, CRAM e Casa da Mulher Brasileira)",
    categoria: ["Feminicídio"],
    descricao: "Delegacias e centros presenciais com acolhimento psicológico, social e jurídico. O Ligue 180 informa a unidade mais próxima.",
    numero: null,
    link: "https://www.gov.br/mulheres/pt-br/central-de-conteudos/publicacoes/guia-pratico-ligue-180_versao_defeso_eleitoral.pdf/@@display-file/file"
  },
  {
    id: 5,
    titulo: "Ministério Público do Trabalho - Denuncie",
    categoria: ["Assédio sexual", "Assédio moral", "Capacitismo"],
    descricao: "Portal para denunciar assédio moral e sexual e discriminação no trabalho. O telefone é o da sede, em Brasília, de segunda a sexta, das 9h às 19h.",
    numero: "(61) 3314-8500",
    link: "https://mpt.mp.br/pgt/servicos/servico-denuncie"
  },
  {
    id: 6,
    titulo: "Ouvidoria do Ministério da Igualdade Racial",
    categoria: ["Racismo"],
    descricao: "Recebe e acompanha denúncias de racismo. Contato por e-mail: ouvidoria@igualdaderacial.gov.br.",
    numero: null,
    link: "https://www.gov.br/igualdaderacial/pt-br/assuntos/programas-e-projetos/guia-denuncias-racismo-religioso/DIGITAL_GUIA_DE_DENNCIAS.pdf"
  },
  {
    id: 7,
    titulo: "Ouvidoria-Geral do SUS (Disque Saúde 136)",
    categoria: ["Capacitismo", "Saúde mental"],
    descricao: "Recebe denúncias, reclamações e solicitações sobre serviços de saúde do SUS. Atende pelo número 136 e também permite registrar a manifestação pela internet.",
    numero: "136",
    link: "https://www.gov.br/pt-br/servicos/cadastrar-manifestacao-na-ouvidoria-geral-do-sus-ouvsus"
  },
  {
    id: 8,
    titulo: "Rede de Atenção Psicossocial - CAPS (SUS)",
    categoria: ["Saúde mental"],
    descricao: "Serviços públicos do SUS para cuidar da saúde mental, inclusive em situações de crise. O atendimento no CAPS pode começar por procura direta ou por encaminhamento de outro serviço.",
    numero: null,
    link: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental"
  },
  {
    id: 9,
    titulo: "188 - Centro de Valorização da Vida (CVV)",
    categoria: ["Saúde mental"],
    descricao: "Apoio emocional e prevenção do suicídio. Gratuito, anônimo e 24 horas, por telefone, chat e e-mail. Serviço do CVV, organização da sociedade civil que atua em cooperação com o Ministério da Saúde.",
    numero: "188",
    link: "https://www.cvv.org.br"
  }
];
