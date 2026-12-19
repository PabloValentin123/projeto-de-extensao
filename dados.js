// dados.js — Versão final consolidada (Bússola de Apoio)
// Contém:
//   1. temasInfo: resumo claro, base legal e orientação por categoria.
//   2. canais: lista de canais oficiais de emergência, denúncia e acolhimento.

const temasInfo = {
  "Feminicídio": {
    titulo: "Feminicídio e violência contra a mulher",
    definicao:
      "Homicídio de mulher por razões da condição do sexo feminino. A prevenção passa pela denúncia de ameaças, agressões e violência doméstica.",
    baseLegal:
      "Lei nº 14.994/2024 (Código Penal, art. 121-A): crime autônomo e hediondo, com reclusão de 20 a 40 anos. Articulado à Lei Maria da Penha (Lei nº 11.340/2006).",
    orientacao:
      "Qualquer pessoa que conheça a situação pode denunciar pelo Ligue 180. Em risco imediato, ligue 190."
  },
  "Homofobia": {
    titulo: "Homofobia",
    definicao:
      "Discriminação ou violência praticada contra pessoas em razão de sua orientação sexual.",
    baseLegal:
      "Decisão do STF (ADO 26 e MI 4733, de 2019): enquadra condutas homofóbicas nos crimes da Lei do Racismo (Lei nº 7.716/1989).",
    orientacao:
      "A denúncia no Disque 100 é gratuita, sigilosa e pode ser feita por quem sofreu ou por quem presenciou o fato."
  },
  "Transfobia": {
    titulo: "Transfobia",
    definicao:
      "Discriminação ou violência praticada contra pessoas em razão de sua identidade de gênero.",
    baseLegal:
      "Decisão do STF (ADO 26 e MI 4733, de 2019): mesmo enquadramento criminal da Lei do Racismo (Lei nº 7.716/1989).",
    orientacao:
      "O Disque 100 é o canal geral. Para mulheres trans e travestis, o Ligue 180 também oferece atendimento qualificado."
  },
  "Assédio sexual": {
    titulo: "Assédio sexual",
    definicao:
      "Constrangimento com intuito de obter vantagem ou favorecimento sexual usando posição de superior hierárquico ou ascendência no trabalho.",
    baseLegal:
      "Código Penal, art. 216-A (detenção de 1 a 2 anos). Condutas sem relação de hierarquia podem configurar importunação sexual (art. 215-A).",
    orientacao:
      "No trabalho, denuncie ao Ministério Público do Trabalho (MPT). Em casos contra mulheres, também é possível acionar o Ligue 180."
  },
  "Assédio moral": {
    titulo: "Assédio moral",
    definicao:
      "Violência psicológica caracterizada por condutas abusivas, humilhantes ou constrangedoras repetidas no ambiente de trabalho.",
    baseLegal:
      "Amparado na dignidade da pessoa humana e na legislação trabalhista (sem tipo penal específico em vigor no Código Penal até o levantamento).",
    orientacao:
      "Reúna registros (mensagens, e-mails, datas e testemunhas) e registre denúncia no portal do Ministério Público do Trabalho."
  },
  "Racismo": {
    titulo: "Racismo e injúria racial",
    definicao:
      "Discriminação, preconceito ou ofensa dirigida à raça, cor, etnia ou procedência nacional de uma pessoa ou coletividade.",
    baseLegal:
      "Crime inafiançável e imprescritível (CF, art. 5º, XLII). Pela Lei nº 14.532/2023, a injúria racial foi equiparada ao racismo (Lei nº 7.716/1989, art. 2º-A), com reclusão de 2 a 5 anos e multa.",
    orientacao:
      "Guarde provas como prints, fotos, vídeos e nomes de testemunhas. Além do Disque 100 e do Fala.BR, registre boletim de ocorrência na delegacia."
  },
  "Racismo religioso": {
    titulo: "Racismo religioso",
    definicao:
      "Violência e ataques dirigidos às religiões de matriz africana, atingindo pessoas, símbolos, tradições e locais sagrados.",
    baseLegal:
      "Lei nº 7.716/1989 (art. 20) e Lei nº 14.532/2023: reclusão de 1 a 3 anos e multa (de 2 a 5 anos em casos agravados, como redes sociais ou atividades públicas).",
    orientacao:
      "Em ocorrência imediata, ligue 190. Em ataques virtuais, salve o link e capturas de tela para o boletim de ocorrência e denuncie no Disque 100 ou Fala.BR."
  },
  "Capacitismo": {
    titulo: "Capacitismo",
    definicao:
      "Discriminação, preconceito ou restrição de direitos contra pessoas com deficiência.",
    baseLegal:
      "Lei Brasileira de Inclusão (Lei nº 13.146/2015, art. 88): reclusão de 1 a 3 anos e multa (2 a 5 anos quando ocorre por meios de comunicação ou publicações).",
    orientacao:
      "O Disque 100 atende inclusive por videochamada em Libras. Para casos no trabalho, procure o MPT; nos serviços de saúde, acione o Disque Saúde 136."
  },
  "Saúde mental": {
    titulo: "Saúde mental (acolhimento e cuidado)",
    definicao:
      "Envolve o bem-estar emocional e psicológico. Aqui os canais são de escuta, acolhimento e cuidado — não de denúncia.",
    baseLegal:
      "O direito à saúde inclui o cuidado em saúde mental, garantido pelo SUS por meio da Rede de Atenção Psicossocial (RAPS).",
    orientacao:
      "O atendimento no CAPS pode começar por procura direta, sem necessidade de encaminhamento prévio. Para apoio emocional imediato, ligue 188 (CVV)."
  }
};

const canais = [
  {
    id: 1,
    tipo: "denuncia",
    titulo: "Ligue 180 — Central de Atendimento à Mulher",
    categoria: ["Feminicídio", "Transfobia", "Assédio sexual"],
    descricao:
      "Acolhe, orienta e registra denúncias de violência contra a mulher (incluindo mulheres trans e travestis). Também informa a unidade presencial mais próxima.",
    destaques: ["24 horas", "Gratuito", "Sigiloso", "Libras"],
    numero: "180",
    whatsapp: "556196100180",
    whatsappExibicao: "(61) 9610-0180",
    email: "central180@mulheres.gov.br",
    link: "https://www.gov.br/pt-br/servicos/denunciar-e-buscar-ajuda-a-vitimas-de-violencia-contra-mulheres",
    linkTexto: "Acessar serviço no Gov.br"
  },
  {
    id: 2,
    tipo: "denuncia",
    titulo: "Disque 100 — Disque Direitos Humanos",
    categoria: [
      "Homofobia",
      "Transfobia",
      "Racismo",
      "Racismo religioso",
      "Capacitismo"
    ],
    descricao:
      "Recebe denúncias de violações de direitos humanos com protocolo para acompanhamento. Também atende pelo Telegram (\"Direitos Humanos Brasil\").",
    destaques: ["24 horas", "Gratuito", "Anônimo", "Libras"],
    numero: "100",
    whatsapp: "5561996110100",
    whatsappExibicao: "(61) 99611-0100",
    link: "https://www.gov.br/pt-br/servicos/denunciar-violacao-de-direitos-humanos",
    linkTexto: "Acessar serviço no Gov.br"
  },
  {
    id: 3,
    tipo: "emergencia",
    titulo: "190 — Polícia Militar (Emergência)",
    categoria: [
      "Feminicídio",
      "Homofobia",
      "Transfobia",
      "Racismo",
      "Racismo religioso"
    ],
    descricao:
      "Acione imediatamente em caso de risco à vida, ameaça urgente ou crime em andamento. Complementa os demais canais de denúncia, mas não os substitui.",
    destaques: ["Emergência", "24 horas", "Gratuito"],
    numero: "190",
    link: "https://www.gov.br/mj/pt-br",
    linkTexto: "Portal da Segurança Pública (MJSP)"
  },
  {
    id: 4,
    tipo: "acolhimento",
    titulo: "Rede de Atendimento à Mulher (DEAM, CRAM e Casa da Mulher Brasileira)",
    categoria: ["Feminicídio"],
    descricao:
      "Delegacias especializadas e centros presenciais com acolhimento psicológico, social e jurídico. Ligue 180 para consultar a unidade mais próxima.",
    destaques: ["Presencial", "Gratuito", "Acolhimento"],
    numero: null,
    link: "https://www.gov.br/mulheres/pt-br",
    linkTexto: "Portal do Ministério das Mulheres",
    linkSecundario:
      "https://www.gov.br/mulheres/pt-br/central-de-conteudos/publicacoes/guia-pratico-ligue-180_versao_defeso_eleitoral.pdf/@@display-file/file",
    linkSecundarioTexto: "Guia Prático Ligue 180 (PDF)"
  },
  {
    id: 5,
    tipo: "denuncia",
    titulo: "Ministério Público do Trabalho — Denuncie",
    categoria: ["Assédio sexual", "Assédio moral", "Capacitismo"],
    descricao:
      "Portal on-line com seletor de estado para denunciar assédio moral, assédio sexual e discriminação no trabalho. Sede em Brasília: seg. a sex., 9h às 19h.",
    destaques: ["On-line", "Sigiloso", "Trabalhista"],
    numero: "(61) 3314-8500",
    link: "https://mpt.mp.br/pgt/servicos/servico-denuncie",
    linkTexto: "Fazer denúncia no MPT"
  },
  {
    id: 6,
    tipo: "denuncia",
    titulo: "Ouvidoria do Ministério da Igualdade Racial e Fala.BR",
    categoria: ["Racismo", "Racismo religioso"],
    descricao:
      "Recebe e acompanha denúncias de racismo e racismo religioso pela plataforma federal Fala.BR ou por e-mail direto da Ouvidoria.",
    destaques: ["On-line", "E-mail", "Protocolo"],
    numero: null,
    email: "ouvidoria@igualdaderacial.gov.br",
    link: "https://falabr.cgu.gov.br/",
    linkTexto: "Registrar manifestação no Fala.BR",
    linkSecundario:
      "https://www.gov.br/igualdaderacial/pt-br/assuntos/programas-e-projetos/guia-denuncias-racismo-religioso/DIGITAL_GUIA_DE_DENNCIAS.pdf",
    linkSecundarioTexto: "Guia de Denúncias (PDF)"
  },
  {
    id: 7,
    tipo: "denuncia",
    titulo: "Ouvidoria-Geral do SUS (Disque Saúde 136)",
    categoria: ["Capacitismo", "Saúde mental"],
    descricao:
      "Recebe denúncias, reclamações e solicitações sobre serviços do SUS. Telefone de seg. a sex. (8h às 20h) e sábados (8h às 18h), além de registro on-line.",
    destaques: ["Gratuito", "On-line e telefone", "SUS"],
    numero: "136",
    link: "https://www.gov.br/pt-br/servicos/cadastrar-manifestacao-na-ouvidoria-geral-do-sus-ouvsus",
    linkTexto: "Registrar no OuvSUS (Gov.br)"
  },
  {
    id: 8,
    tipo: "acolhimento",
    titulo: "Rede de Atenção Psicossocial — CAPS (SUS)",
    categoria: ["Saúde mental"],
    descricao:
      "Serviços públicos gratuitos do SUS para cuidado contínuo em saúde mental, inclusive em crises. O atendimento pode começar por procura direta.",
    destaques: ["Gratuito", "Procura direta", "SUS"],
    numero: null,
    link: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental",
    linkTexto: "Saiba como acessar no Ministério da Saúde"
  },
  {
    id: 9,
    tipo: "acolhimento",
    titulo: "188 — Centro de Valorização da Vida (CVV)",
    categoria: ["Saúde mental"],
    descricao:
      "Apoio emocional e prevenção do suicídio por telefone, chat e e-mail. Organização da sociedade civil que atua em cooperação com o Ministério da Saúde.",
    destaques: ["24 horas", "Gratuito", "Anônimo", "Chat on-line"],
    numero: "188",
    link: "https://www.cvv.org.br",
    linkTexto: "Acessar chat e site do CVV"
  }
];
