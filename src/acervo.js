// Personalize a instituição, o repositório e os projetos neste arquivo.
// Os projetos, as equipes, as datas e os contatos abaixo são fictícios.
export const instituicao = {
  nome: 'Acervo Aberto',
  demonstracao: true,
  repositorio: 'https://github.com/heliastorres/acervo-aberto',
  destaque: 'herbario-de-bairro',
  apresentacao: 'Conheça projetos de extensão, iniciação científica e pesquisa e encontre as equipes responsáveis.'
};

export const projetos = [
  {
    id: 'ecosala',
    titulo: 'EcoSala',
    modalidade: 'Extensão',
    area: 'Tecnologia e sustentabilidade',
    situacao: 'Em andamento',
    resumo: 'Estudantes medem o consumo de computadores ociosos e testam uma rotina para economizar energia no laboratório.',
    descricao: [
      'Projeto fictício. O EcoSala começou em 10 de agosto de 2026 e tem encerramento previsto para 18 de dezembro de 2026. O objetivo é descobrir quanto os computadores de dois laboratórios do Centro de Formação Vila Ipê consomem fora do horário de aula e usar os dados para orientar estudantes e técnicos.',
      'A equipe acompanha oito computadores em horários de aula, intervalos e fins de turno. As medições feitas na tomada são registradas junto com o tempo de uso e o número de máquinas ligadas. Os dados ajudam a comparar dias com rotinas semelhantes antes de propor mudanças.',
      'Em outubro, uma oficina com duas turmas mostrou como ler o medidor e interpretar os gráficos. A turma sugeriu identificar os equipamentos que precisam ficar ligados e montar uma lista de conferência para o último horário de aula.',
      'Em novembro, um dos laboratórios começou a testar a lista com acompanhamento da equipe técnica. No fechamento do projeto, os estudantes vão comparar os registros antes e depois do teste e entregar um guia para que outras turmas repitam a atividade.'
    ],
    responsavel: 'Profa. Lívia Brum (coordenação), Caio Fontoura e Nara Peixoto',
    email: 'ecosala@example.org',
    imagem: 'imagens/ecosala.webp',
    textoAlternativo: 'Ilustração de uma placa de circuito com um sinal elétrico ao centro.'
  },
  {
    id: 'herbario-de-bairro',
    titulo: 'Herbário de bairro',
    modalidade: 'Iniciação científica',
    area: 'Botânica',
    situacao: 'Em andamento',
    resumo: 'Um inventário ilustrado registra plantas de praças e jardins e reúne pistas para identificá-las ao longo do ano.',
    descricao: [
      'Projeto fictício. O Herbário de bairro começou em 3 de agosto de 2026, com conclusão prevista para 26 de fevereiro de 2027. O objetivo é montar um guia visual das plantas encontradas em três praças do bairro de Vila Ipê, com descrições que possam ser usadas por estudantes, professores e moradores.',
      'Nas visitas quinzenais, a equipe fotografa folhas, flores e frutos, descreve as condições de luz e revisita os mesmos pontos para acompanhar mudanças ao longo do ano. As observações são feitas no local e as plantas permanecem nas praças.',
      'Até novembro, a equipe montou 18 fichas preliminares com nome popular, ambiente e pistas para diferenciar plantas parecidas. Algumas observações ainda precisam ser revisadas porque havia apenas folhas na primeira visita.',
      'A próxima etapa é comparar as fichas com novos registros durante o verão e testar o guia em uma caminhada com educadores do bairro. As dúvidas do grupo vão orientar as legendas e o glossário da versão final.'
    ],
    responsavel: 'Prof. Mauro Vilar (orientação), Elisa Prado e Raul Esteves',
    email: 'herbario@example.org',
    imagem: 'imagens/herbario.webp',
    textoAlternativo: 'Prancha botânica com frondes de samambaia sobre uma grade verde.'
  },
  {
    id: 'rios-do-entorno',
    titulo: 'Rios do entorno',
    modalidade: 'Pesquisa',
    area: 'Geografia e meio ambiente',
    situacao: 'Concluído',
    resumo: 'Mapas e observações de campo reconstituem o caminho de dois córregos que atravessam a Vila Ipê.',
    descricao: [
      'Projeto fictício. O estudo foi realizado de 2 de fevereiro a 30 de setembro de 2026. Seu objetivo foi descrever por onde passam os córregos do Cedro e do Pessegueiro, identificar os trechos visíveis da rua e registrar onde os mapas consultados divergiam.',
      'A equipe comparou mapas de três décadas e percorreu 11 pontos públicos. Em cada visita, registrou a presença de pontes, galerias e áreas de margem visível. Os segmentos cuja localização não pôde ser confirmada aparecem com traço pontilhado no mapa final.',
      'O trabalho resultou em dois mapas comentados e um roteiro de caminhada de seis paradas. Na apresentação de encerramento, professores da região usaram o roteiro para relacionar o relevo do bairro ao caminho percorrido pela água.',
      'O caderno de campo inclui as datas das visitas e a origem de cada trecho do mapa. Assim, quem retomar a pesquisa poderá revisar as observações sem perder a referência dos registros anteriores.'
    ],
    responsavel: 'Profa. Célia Novais (coordenação), Vítor Pacheco e Iara Mendonça',
    email: 'rios@example.org',
    imagem: 'imagens/rios.webp',
    textoAlternativo: 'Mapa ilustrativo com um rio sinuoso entre curvas de nível.'
  },
  {
    id: 'oficina-circuitos-do-cotidiano',
    titulo: 'Circuitos do cotidiano',
    modalidade: 'Extensão',
    area: 'Eletrônica e educação',
    situacao: 'Concluído',
    resumo: 'Oficinas na biblioteca comunitária ensinam jovens a montar circuitos simples com papel, fita condutiva e luzes LED.',
    descricao: [
      'Projeto fictício. Entre 14 de março e 27 de junho de 2026, o projeto promoveu quatro encontros na Biblioteca Comunitária Estação Nascente. O objetivo foi apresentar noções de eletrônica a jovens de 12 a 16 anos por meio de objetos que pudessem construir e testar em grupo.',
      'Os participantes começaram desenhando um caminho para a corrente no papel. Depois, usaram fita condutiva, pilhas e luzes LED para construir cartões luminosos. Cada dupla registrou quais ajustes fizeram a luz acender e explicou a montagem a outra dupla.',
      'Ao fim do ciclo, 24 participantes produziram cartões e esquemas para uma mostra aberta às famílias. A equipe reuniu os erros mais comuns e montou um roteiro de três atividades com lista de materiais e sugestões para mediadores.',
      'A biblioteca recebeu os materiais restantes e uma cópia do roteiro para repetir as atividades em seu clube de ciências.'
    ],
    responsavel: 'Prof. Breno Seixas (coordenação), Nina Teles e Artur Leal',
    email: 'circuitos@example.org',
    imagem: 'imagens/oficina-circuitos-do-cotidiano.webp',
    textoAlternativo: 'Cartão de papel com fita condutiva ligando uma pilha botão a um LED aceso.'
  },
  {
    id: 'sementes-da-praca',
    titulo: 'Sementes da praça',
    modalidade: 'Extensão',
    area: 'Educação ambiental e jardinagem',
    situacao: 'Em andamento',
    resumo: 'Moradores e estudantes cuidam de canteiros coletivos e produzem fichas sobre as plantas cultivadas.',
    descricao: [
      'Projeto fictício. A iniciativa começou em 5 de setembro de 2026 e segue até 20 de março de 2027. O objetivo é organizar, junto com moradores da Vila Ipê, um espaço de aprendizagem sobre cultivo na Praça das Araucárias, com atividades para famílias e estudantes.',
      'Os encontros acontecem aos sábados. O grupo observa a incidência de sol, planeja onde colocar os canteiros e faz um rodízio de cuidados. Cada ficha de cultivo registra a data de plantio, a frequência de rega observada e os sinais de que a planta precisa de atenção.',
      'Até novembro, foram preparados três canteiros e oito fichas de acompanhamento. Moradores sugeriram placas com letras maiores e um quadro com a escala semanal para facilitar o uso do espaço entre os encontros.',
      'Nas próximas oficinas, o grupo vai testar as placas e registrar as mudanças nos canteiros durante o verão. O último encontro será dedicado a uma troca de mudas e à entrega do caderno de cultivo à associação do bairro.'
    ],
    responsavel: 'Profa. Júlia Candeias (coordenação), Mateus Jordão e Lia Farias',
    email: 'sementes@example.org',
    imagem: 'imagens/sementes-da-praca.webp',
    textoAlternativo: 'Canteiros comunitários com mudas e detalhes ilustrados da germinação e das raízes.'
  },
  {
    id: 'mapa-dos-dias-de-chuva',
    titulo: 'Mapa dos dias de chuva',
    modalidade: 'Iniciação científica',
    area: 'Cartografia e clima urbano',
    situacao: 'Em andamento',
    resumo: 'Um mapa compara pontos de acúmulo de água observados por estudantes após chuvas na Vila Ipê.',
    descricao: [
      'Projeto fictício. O levantamento começou em 17 de agosto de 2026 e termina em 15 de abril de 2027. O objetivo é verificar se poças e áreas de drenagem lenta se repetem perto de pontos de ônibus e travessias do bairro após diferentes episódios de chuva.',
      'Os bolsistas percorrem o mesmo trajeto depois das chuvas, quando as condições permitem a visita. Registram o horário e a localização das observações e anotam o tipo de piso e a presença de bocas de lobo. As fotografias são tomadas de locais seguros e enquadram apenas a via observada.',
      'A primeira rodada cobriu seis pontos em três dias de observação. Dois pontos apresentaram acúmulo em mais de uma visita, mas ainda não há registros suficientes para distinguir problemas recorrentes de eventos isolados.',
      'A próxima rodada vai acrescentar visitas em períodos secos para comparar os mesmos locais. Ao final, a equipe pretende publicar um mapa comentado com o número de observações por ponto e as limitações da amostra.'
    ],
    responsavel: 'Profa. Renata Valverde (orientação), Davi Serpa e Olívia Paes',
    email: 'mapa-chuva@example.org',
    imagem: 'imagens/mapa-dos-dias-de-chuva.webp',
    textoAlternativo: 'Vista de cima de um cruzamento com poças, faixas de pedestres e uma boca de lobo.'
  },
  {
    id: 'termometros-de-baixo-custo',
    titulo: 'Termômetros de baixo custo',
    modalidade: 'Iniciação científica',
    area: 'Instrumentação e ciência de dados',
    situacao: 'Concluído',
    resumo: 'Bolsistas comparam sensores digitais e documentam quando é preciso calibrá-los antes de medir.',
    descricao: [
      'Projeto fictício. A pesquisa ocorreu de 9 de fevereiro a 31 de agosto de 2026. O objetivo foi avaliar a concordância entre sensores digitais de baixo custo e um termômetro de referência em faixas de temperatura usadas em aulas de ciências.',
      'A equipe comparou nove sensores em cinco condições de temperatura. Em cada condição, esperou a estabilização do conjunto antes de registrar as leituras e repetiu a medição em dias diferentes para verificar se as diferenças voltavam a aparecer.',
      'No experimento, sete sensores ficaram dentro da diferença máxima de 1 °C definida para a atividade. Os dois restantes apresentaram desvios recorrentes. Esses valores descrevem apenas os sensores testados e as condições usadas no laboratório.',
      'O trabalho foi encerrado com um caderno de procedimentos, uma planilha de leituras e um cartaz para a feira de ciências. Os materiais ajudam novas turmas a discutir a diferença entre medir repetidamente e medir perto de um valor de referência.'
    ],
    responsavel: 'Prof. Hugo Salgado (orientação), Alice Noronha e Theo Rezende',
    email: 'termometros@example.org',
    imagem: 'imagens/termometros-de-baixo-custo.webp',
    textoAlternativo: 'Termômetro digital cercado por desenhos de sensores, trilhas eletrônicas e um gráfico.'
  },
  {
    id: 'sombras-da-vila',
    titulo: 'Sombras da Vila',
    modalidade: 'Pesquisa',
    area: 'Arborização e conforto térmico',
    situacao: 'Em andamento',
    resumo: 'O estudo acompanha horários de sombra e temperatura em trechos usados no caminho entre a escola e a biblioteca.',
    descricao: [
      'Projeto fictício. O estudo começou em 1º de setembro de 2026 e tem término previsto para 28 de maio de 2027. O objetivo é identificar em quais horários a vegetação e as construções oferecem sombra nos caminhos de pedestres entre três espaços públicos da Vila Ipê.',
      'A equipe observa 14 trechos, repetindo a visita pela manhã e à tarde. Em cada trecho, anota se há sombra, se o piso está exposto e se existem áreas para pausa. As temperaturas são comparadas em superfícies semelhantes e em horários próximos.',
      'Os registros da primavera já mostram que alguns pontos sombreados de manhã ficam expostos à tarde. A equipe está ampliando a série para verificar se esse padrão se mantém fora das condições da primeira rodada.',
      'No encerramento, o grupo vai apresentar o mapa dos trechos observados a representantes da escola e da biblioteca e registrar sugestões de percurso para uma próxima rodada de estudo.'
    ],
    responsavel: 'Profa. Sofia Barreto (coordenação), Ícaro Pimentel e Lena Duarte',
    email: 'sombras@example.org',
    imagem: 'imagens/sombras-da-vila.webp',
    textoAlternativo: 'Caminho de pedestres com trechos ensolarados e sombras projetadas pelas árvores.'
  },
  {
    id: 'cartas-de-caminhada',
    titulo: 'Cartas de caminhada',
    modalidade: 'Pesquisa',
    area: 'Mobilidade urbana e território',
    situacao: 'Concluído',
    resumo: 'Mapas a pé registram ligações entre praças, pontos de ônibus e espaços culturais de um bairro fictício.',
    descricao: [
      'Projeto fictício. Realizado de 6 de abril a 23 de outubro de 2026, o estudo investigou como moradores se deslocavam a pé entre o Terminal Alto do Ipê, a biblioteca e duas praças. O objetivo foi entender por que trajetos curtos no mapa podiam ser mais demorados na prática.',
      'A equipe acompanhou 12 caminhadas e comparou o percurso feito com a rota mais direta no mapa. Também descreveu o estado das calçadas, os locais de travessia e os pontos onde era preciso mudar de lado ou dar a volta.',
      'Os resultados foram reunidos em três cartas que mostram o trajeto, o tempo observado e os principais desvios. Em uma roda de conversa, moradores usaram os mapas para indicar passagens que não estavam representadas na primeira versão.',
      'Ao concluir a pesquisa, a equipe entregou uma versão impressa das cartas à biblioteca e documentou quais sugestões exigiriam uma nova visita antes de entrar no mapa.'
    ],
    responsavel: 'Prof. André Lacerda (coordenação), Helena Reis e Bruno Sampaio',
    email: 'cartas-caminhada@example.org',
    imagem: 'imagens/cartas-de-caminhada.webp',
    textoAlternativo: 'Mapa de quarteirões com um trajeto destacado entre duas praças e um parque.'
  }
];
