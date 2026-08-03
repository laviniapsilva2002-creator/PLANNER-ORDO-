import {
  ModuleItem,
  FeatureQuickCard,
  LifeBenefit,
  StepTimeline,
  TargetAudience,
  ComparisonRow,
  FaqItem,
} from '../types';

export const CHECKOUT_URL = 'https://pay.hotmart.com/S106999557T?off=q93g72lu&hotfeature=51';
export const INSTAGRAM_URL = 'https://www.instagram.com/laviperin/';

export const PRODUCT_INFO = {
  name: 'Ordo | Planner Digital',
  tagline: 'Sua vida em perfeita ordem.',
  description:
    'O Ordo é um Planner Digital desenvolvido para Notion que centraliza toda a organização da sua vida em um único lugar. O sistema une estética refinada, praticidade e clareza intencional.',
  priceOriginal: 'R$ 69,90',
  priceCurrent: 'R$ 49,90',
  discountBadge: 'Oferta Exclusiva',
  paymentMethodText: 'Pagamento único · Acesso vitalício no seu Notion',
};

export const AUTHOR_INFO = {
  name: 'Lavínia Perin',
  role: 'Criadora do Ordo | Planner Digital',
  instagram: INSTAGRAM_URL,
  bioParagraphs: [
    'Olá, eu sou Lavínia.',
    'Acredito que organização não é sobre fazer mais, mas sobre viver com mais intenção. Foi com esse propósito que criei o Ordo | Planner Digital, um sistema desenvolvido no Notion para reunir em um único lugar tudo o que faz parte da sua rotina.',
    'Cada detalhe foi pensado para tornar o planejamento mais simples, bonito e funcional, ajudando você a organizar seus hábitos, finanças, leituras, receitas, anotações e objetivos com praticidade.',
    'Espero que o Ordo seja um espaço onde você encontre mais clareza, constância e tranquilidade para construir a rotina que deseja.',
  ],
};

export const QUICK_INDICATORS = [
  'Compatível com Notion',
  'Fácil de usar',
  'Organização completa',
  'Visual Premium',
];

export const QUICK_FEATURES: FeatureQuickCard[] = [
  {
    id: 'dashboard',
    title: 'Dashboard Principal',
    description: 'Centralizador visual de alta prioridade com navegação fluida por todas as áreas.',
    iconName: 'LayoutGrid',
    placeholderId: 'dashboard_principal',
  },
  {
    id: 'mobile',
    title: 'Uso pelo Celular',
    description: 'Layouts responsivos adaptados para acesso rápido e prático onde você estiver.',
    iconName: 'Smartphone',
    placeholderId: 'uso_pelo_celular',
  },
  {
    id: 'habitos',
    title: 'Hábitos',
    description: 'Rastreamento intuitivo de rotinas para construir constância com elegância.',
    iconName: 'CheckCircle2',
    placeholderId: 'habitos',
  },
  {
    id: 'mensal',
    title: 'Planejamento Mensal',
    description: 'Visão panorâmica dos seus meses para nunca perder eventos ou compromissos.',
    iconName: 'CalendarDays',
    placeholderId: 'planejamento_mensal',
  },
  {
    id: 'anual',
    title: 'Planejamento Anual',
    description: 'Mapeamento de objetivos estratégicos e visão de longo prazo para o seu ano.',
    iconName: 'Sparkles',
    placeholderId: 'planejamento_anual',
  },
  {
    id: 'financas',
    title: 'Finanças',
    description: 'Controle desapegado e inteligente de entradas, saídas, economias e metas.',
    iconName: 'Wallet',
    placeholderId: 'financas',
  },
  {
    id: 'livros',
    title: 'Livros',
    description: 'Estante digital de leituras para organizar suas resenhas, metas e aprendizados.',
    iconName: 'BookOpen',
    placeholderId: 'livros',
  },
  {
    id: 'midias',
    title: 'Mídias',
    description: 'Espaço dedicado para organizar filmes, séries, podcasts e conteúdos salvos.',
    iconName: 'Film',
    placeholderId: 'midias',
  },
  {
    id: 'receitas',
    title: 'Receitas',
    description: 'Livro de receitas pessoal categorizado para inspirar seus momentos culinários.',
    iconName: 'UtensilsCrossed',
    placeholderId: 'receitas',
  },
  {
    id: 'anotacoes',
    title: 'Anotações',
    description: 'Central de ideias rápidas e cadernos temáticos para nunca perder um insight.',
    iconName: 'FileText',
    placeholderId: 'anotacoes',
  },
];

export const MODULE_DEEP_DIVE: ModuleItem[] = [
  {
    id: 'dashboard',
    number: '01',
    title: 'Dashboard Principal',
    subtitle: 'Sua central de comando diária',
    description:
      'Uma visão limpa e harmoniosa que reúne tudo o que é mais importante na sua rotina em uma única tela. Desenvolvida para que você abra o Notion e sinta paz imediata.',
    benefits: [
      'Visualização imediata das tarefas e compromissos do dia',
      'Atalhos diretos para todos os sub-sistemas do Ordo',
      'Citações inspiradoras e bloco de notas de captura rápida',
      'Layout minimalista sem sobrecarga de informações',
    ],
    placeholderId: 'dashboard_principal',
    placeholderLabel: '📷 Inserir captura do Dashboard',
    placeholderAspect: '16:10',
    iconName: 'LayoutGrid',
  },
  {
    id: 'mobile',
    number: '02',
    title: 'Uso Otimizado pelo Celular',
    subtitle: 'Sua rotina na palma da mão',
    description:
      'Projetado minuciosamente para ser agradável e funcional no smartphone. Adicione tarefas, marque hábitos e consulte informações em segundos, onde quer que você esteja.',
    benefits: [
      'Visualização em colunas simples adaptada para telas touch',
      'Botões de atalho rápido para marcações instantâneas',
      'Sincronização em tempo real entre computador e celular',
      'Leveza e resposta rápida sem travamentos',
    ],
    placeholderId: 'uso_pelo_celular',
    placeholderLabel: '📷 Inserir captura do Uso pelo Celular',
    placeholderAspect: '9:19.5',
    iconName: 'Smartphone',
  },
  {
    id: 'habitos',
    number: '03',
    title: 'Hábitos & Constância',
    subtitle: 'Cultive disciplina com leveza',
    description:
      'Transforme intenções em hábitos consolidados. O tracker de hábitos do Ordo estimula a constância sem gerar ansiedade ou sensação de cobrança excessiva.',
    benefits: [
      'Acompanhamento semanal e mensal de progresso',
      'Indicadores visuais sutis e recompensadores',
      'Espaço para definir a intenção por trás de cada hábito',
      'Fácil personalização para a sua realidade',
    ],
    placeholderId: 'habitos',
    placeholderLabel: '📷 Inserir captura de Hábitos',
    placeholderAspect: '16:10',
    iconName: 'CheckCircle2',
  },
  {
    id: 'mensal',
    number: '04',
    title: 'Planejamento Mensal',
    subtitle: 'Clareza para os próximos 30 dias',
    description:
      'Tenha uma perspectiva clara das suas metas mensais, datas comemorativas, projetos e prioridades de cada mês com estética minimalista.',
    benefits: [
      'Calendário mensal com visual elegante',
      'Definição de foco principal do mês',
      'Review de conquistas e aprendizados de cada ciclo',
      'Espaço para listas de intenções e compras planejadas',
    ],
    placeholderId: 'planejamento_mensal',
    placeholderLabel: '📷 Inserir captura do Planejamento Mensal',
    placeholderAspect: '16:10',
    iconName: 'CalendarDays',
  },
  {
    id: 'anual',
    number: '05',
    title: 'Planejamento Anual',
    subtitle: 'Mapeie o futuro que você deseja construir',
    description:
      'Defina grandes objetivos, marcos anuais e visão de futuro. Divida suas metas em etapas alcançáveis e acompanhe a evolução ao longo dos meses.',
    benefits: [
      'Visão geral dividida por quadrimestres ou trimestres',
      'Mural de visão e quadro de metas por áreas da vida',
      'Linha do tempo de grandes conquistas do ano',
      'Evolução gradual e alinhamento com seus valores',
    ],
    placeholderId: 'planejamento_anual',
    placeholderLabel: '📷 Inserir captura do Planejamento Anual',
    placeholderAspect: '16:10',
    iconName: 'Sparkles',
  },
  {
    id: 'financas',
    number: '06',
    title: 'Controle Financeiro',
    subtitle: 'Tranquilidade e clareza com o seu dinheiro',
    description:
      'Gerencie suas entradas, despesas fixas, variáveis e metas de economia em uma estrutura descomplicada que desmistifica a organização financeira.',
    benefits: [
      'Balanço mensal simplificado entre receitas e despesas',
      'Controle de assinaturas e contas recorrentes',
      'Acompanhamento de metas de reserva e investimento',
      'Gráficos e resumos visuais práticos no Notion',
    ],
    placeholderId: 'financas',
    placeholderLabel: '📷 Inserir captura de Finanças',
    placeholderAspect: '16:10',
    iconName: 'Wallet',
  },
  {
    id: 'livros',
    number: '07',
    title: 'Biblioteca de Livros',
    subtitle: 'Sua estante digital pessoal',
    description:
      'Catalogue suas leituras atuais, desejadas e concluídas. Registre resenhas, trechos favoritos e acompanhe sua meta de leitura com satisfação visual.',
    benefits: [
      'Galeria com capas dos livros em visual sofisticado',
      'Filtros por gênero, autor, nota e status de leitura',
      'Caderno de notas e destaques para cada livro',
      'Contador automático de livros lidos no ano',
    ],
    placeholderId: 'livros',
    placeholderLabel: '📷 Inserir captura de Livros',
    placeholderAspect: '16:10',
    iconName: 'BookOpen',
  },
  {
    id: 'midias',
    number: '08',
    title: 'Mídias & Entretenimento',
    subtitle: 'Guarde o que te inspira',
    description:
      'Organize filmes para assistir, séries em andamento, podcasts marcantes e documentários recomendados em um único lugar estético e funcional.',
    benefits: [
      'Quadro visual de filmes, séries e mídias salvas',
      'Classificação por avaliação pessoal e recomendações',
      'Listas temáticas para noites de cinema ou viagens',
      'Nunca mais esqueça uma boa indicação',
    ],
    placeholderId: 'midias',
    placeholderLabel: '📷 Inserir captura de Mídias',
    placeholderAspect: '16:10',
    iconName: 'Film',
  },
  {
    id: 'receitas',
    number: '09',
    title: 'Caderno de Receitas',
    subtitle: 'Inspiração culinária organizada',
    description:
      'Reúna suas receitas preferidas, pratos rápidos do dia a dia e criações especiais com lista de ingredientes e modo de preparo prático.',
    benefits: [
      'Galeria gastronômica com fotos e categorias',
      'Filtros por tempo de preparo, refeição e ocasião',
      'Lista de compras integrada para facilitar a rotina',
      'Acesso fácil durante a cozinha via tablet ou celular',
    ],
    placeholderId: 'receitas',
    placeholderLabel: '📷 Inserir captura de Receitas',
    placeholderAspect: '16:10',
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'anotacoes',
    number: '10',
    title: 'Central de Anotações & Ideias',
    subtitle: 'Um segundo cérebro para seus pensamentos',
    description:
      'Esvazie a mente com um sistema de captura rápida para pensamentos soltos, listas diversas, rascunhos de projetos e informações importantes.',
    benefits: [
      'Inbox de captura rápida para ideias instantâneas',
      'Organização por pastas e tags temáticas',
      'Pesquisa rápida de conteúdos e anotações antigas',
      'Espaço livre de distrações para escrita fluida',
    ],
    placeholderId: 'anotacoes',
    placeholderLabel: '📷 Inserir captura de Anotações',
    placeholderAspect: '16:10',
    iconName: 'FileText',
  },
];

export const LIFE_BENEFITS: LifeBenefit[] = [
  {
    id: 'organizacao',
    title: 'Mais Organização',
    description: 'Tudo o que você precisa centralizado em uma estrutura coesa e intuitiva.',
    iconName: 'Layout',
  },
  {
    id: 'disciplina',
    title: 'Mais Disciplina',
    description: 'Sistemas visuais que tornam o acompanhamento diário natural e recompensador.',
    iconName: 'Target',
  },
  {
    id: 'clareza',
    title: 'Mais Clareza',
    description: 'Saiba exatamente quais são suas prioridades sem sobrecarga mental.',
    iconName: 'Compass',
  },
  {
    id: 'constancia',
    title: 'Mais Constância',
    description: 'Cultive hábitos sustentáveis a longo prazo com acompanhamento simples.',
    iconName: 'Activity',
  },
  {
    id: 'tempo',
    title: 'Economia de Tempo',
    description: 'Pare de procurar anotações espalhadas em papéis e aplicativos diferentes.',
    iconName: 'Clock',
  },
  {
    id: 'tudo-em-um',
    title: 'Tudo em um Lugar',
    description: 'Finanças, leituras, rotina e metas integrados no seu Notion.',
    iconName: 'Layers',
  },
  {
    id: 'visual',
    title: 'Visual Elegante',
    description: 'Design minimalista pensado para proporcionar calma e prazer ao planejar.',
    iconName: 'Feather',
  },
  {
    id: 'procrastinacao',
    title: 'Menos Procrastinação',
    description: 'Passos simples e práticos para agir sem ansiedade ou paralisia.',
    iconName: 'Zap',
  },
];

export const TIMELINE_STEPS: StepTimeline[] = [
  {
    step: '01',
    title: 'Adquirir o Ordo',
    subtitle: 'Acesso Imediato',
    description: 'Faça seu pedido de forma segura pela Hotmart por apenas R$ 49,90.',
    iconName: 'ShoppingBag',
  },
  {
    step: '02',
    title: 'Receber o Link',
    subtitle: 'Por E-mail',
    description: 'Você receberá um e-mail imediato com o link exclusivo de acesso ao Ordo.',
    iconName: 'Mail',
  },
  {
    step: '03',
    title: 'Duplicar no Notion',
    subtitle: 'Em 1 Clique',
    description: 'Abra o link e clique em "Duplicar" no canto superior do Notion.',
    iconName: 'Copy',
  },
  {
    step: '04',
    title: 'Começar a Usar',
    subtitle: 'Rotina em Ordem',
    description: 'Pronto! Seu novo sistema de organização está configurado na sua conta.',
    iconName: 'Check',
  },
];

export const TARGET_AUDIENCE: TargetAudience[] = [
  {
    id: 'rotina',
    title: 'Quem quer organizar a rotina',
    description: 'Deseja ter dias mais calmos, previsíveis e intencionais sem caos mental.',
    iconName: 'Sun',
  },
  {
    id: 'habitos',
    title: 'Quem busca criar hábitos sólidos',
    description: 'Quer construir constância em exercícios, leitura e autocuidado.',
    iconName: 'Repeat',
  },
  {
    id: 'mes',
    title: 'Quem quer planejar o mês',
    description: 'Gosta de visualizar compromissos, entregas e metas mensais.',
    iconName: 'Calendar',
  },
  {
    id: 'financas',
    title: 'Quem deseja controlar finanças',
    description: 'Busca clareza de ganhos, gastos e metas de economia descomplicadas.',
    iconName: 'TrendingUp',
  },
  {
    id: 'leituras',
    title: 'Quem gosta de organizar leituras',
    description: 'Deseja ter uma estante virtual com notas, resenhas e metas de livros.',
    iconName: 'Book',
  },
  {
    id: 'filmes',
    title: 'Quem quer guardar filmes e mídias',
    description: 'Gosta de salvar recomendações e registrar opiniões sobre produções.',
    iconName: 'Tv',
  },
  {
    id: 'anotacoes',
    title: 'Quem quer guardar anotações',
    description: 'Precisa de um espaço único para registrar ideias soltas e cadernos.',
    iconName: 'Edit3',
  },
  {
    id: 'centralizar',
    title: 'Quem deseja centralizar tudo',
    description: 'Cansou de usar dezenas de apps e quer toda a vida reunida no Notion.',
    iconName: 'Maximize2',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Arquitetura do Sistema',
    commonPlanner: 'Anotações soltas, blocos desconectados sem visão global',
    ordoPlanner: 'Sistema centralizado e integrado onde todas as páginas se conversam',
  },
  {
    feature: 'Estética Visual',
    commonPlanner: 'Poluição visual, cores gritantes ou layouts genéricos',
    ordoPlanner: 'Design minimalista premium (#473A2F & #C1B5A9) que transmite calma',
  },
  {
    feature: 'Experiência Mobile',
    commonPlanner: 'Desconfigura no celular e exige dar zoom em tabelas largas',
    ordoPlanner: 'Estrutura 100% otimizada para uso prático no smartphone',
  },
  {
    feature: 'Curva de Aprendizado',
    commonPlanner: 'Fórmulas complexas que quebram facilmente e exigem tutorial longo',
    ordoPlanner: 'Pronto para usar em 1 clique: basta duplicar e preencher',
  },
  {
    feature: 'Escopo de Conteúdo',
    commonPlanner: 'Focado apenas em tarefas diárias',
    ordoPlanner: 'Abrange Dashboard, Hábitos, Finanças, Metas, Livros, Mídias, Receitas e Notas',
  },
  {
    feature: 'Investimento & Licença',
    commonPlanner: 'Assinaturas mensais caras em aplicativos fechados',
    ordoPlanner: 'Pagamento único de R$ 49,90 com acesso vitalício no seu Notion',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'celular',
    question: 'Funciona no celular?',
    answer:
      'Sim! O Ordo foi projetado com seções otimizadas para o aplicativo mobile do Notion (iOS e Android), permitindo que você acesse suas listas, hábitos e anotações com extrema rapidez no smartphone.',
  },
  {
    id: 'notion-pago',
    question: 'Preciso do Notion pago?',
    answer:
      'Não. O Ordo funciona perfeitamente no plano 100% gratuito do Notion. Você não precisa pagar absolutamente nada a mais para utilizar o template completo.',
  },
  {
    id: 'como-acesso',
    question: 'Como recebo o acesso após a compra?',
    answer:
      'Imediatamente após a aprovação do seu pagamento na Hotmart, você receberá um e-mail com os dados de acesso e o link direto para duplicar o Ordo no seu Notion em um único clique.',
  },
  {
    id: 'vitalicio',
    question: 'O acesso é vitalício?',
    answer:
      'Sim. O pagamento de R$ 49,90 é único. Uma vez duplicado na sua conta do Notion, o Ordo é seu para sempre, sem mensalidades ou taxas de renovação.',
  },
  {
    id: 'posso-duplicar',
    question: 'Posso duplicar e personalizar?',
    answer:
      'Com certeza! Como o Ordo fica salvo diretamente na sua conta do Notion, você tem liberdade total para ajustar cores, adicionar novas seções ou adaptar campos de acordo com a sua preferência.',
  },
  {
    id: 'facil-usar',
    question: 'É fácil de usar para quem nunca usou o Notion?',
    answer:
      'Sim! O Ordo foi desenhado pensando na simplicidade. Mesmo que você seja iniciante no Notion, o sistema é intuitivo e pronto para uso imediato.',
  },
];
