/**
 * Biblioteca de exercícios VYVA. Textos e classificação próprios.
 * Músculos: descrição anatômica do movimento; a ordem não representa ranking de "melhor exercício".
 * Linha: id | nome | figura | primários | secundários | equipamento | nível | padrão | passos | erros | articulações exigidas | tipo(c=composto,i=isolado,t=tempo)
 */
export type Group = 'Glúteos' | 'Quadríceps' | 'Posterior de coxa' | 'Panturrilhas' | 'Costas' | 'Peito' | 'Ombros' | 'Bíceps' | 'Tríceps' | 'Abdômen' | 'Cardio' | 'Mobilidade';
export const GROUPS: Group[] = ['Glúteos', 'Quadríceps', 'Posterior de coxa', 'Panturrilhas', 'Costas', 'Peito', 'Ombros', 'Bíceps', 'Tríceps', 'Abdômen', 'Cardio', 'Mobilidade'];

export const MUSCLES: Record<string, string> = {
  glmax: 'Glúteo máximo', glmed: 'Glúteo médio', quad: 'Quadríceps', ham: 'Isquiotibiais', add: 'Adutores', hipf: 'Flexores do quadril', calf: 'Gastrocnêmio', sol: 'Sóleo', tib: 'Tibial anterior',
  lats: 'Latíssimo do dorso', mid: 'Romboides e trapézio médio', trap: 'Trapézio superior', low: 'Eretores da espinha', chest: 'Peitoral maior', upchest: 'Peitoral (porção clavicular)', serr: 'Serrátil anterior',
  abs: 'Reto abdominal', obl: 'Oblíquos', delta: 'Deltoide anterior', deltl: 'Deltoide lateral', deltp: 'Deltoide posterior', cuff: 'Manguito rotador', bi: 'Bíceps', brach: 'Braquial', tri: 'Tríceps', fore: 'Antebraços',
};
export const EQUIP: Record<string, string> = {
  BB: 'Barra', DB: 'Halteres', MC: 'Máquina', CB: 'Polia', SM: 'Smith', BW: 'Peso corporal', EL: 'Elástico', KB: 'Kettlebell', BN: 'Banco', PB: 'Barra fixa', PA: 'Paralelas', BO: 'Bola suíça', RO: 'Roda abdominal', CX: 'Caixa/step', TR: 'Esteira', BK: 'Bicicleta', EP: 'Elíptico', ES: 'Escada', RM: 'Remo ergômetro', CO: 'Corda',
};
export const JOINTS: Record<string, string> = { lombar: 'Lombar', joelho: 'Joelho', ombro: 'Ombro', punho: 'Punho', cotovelo: 'Cotovelo', quadril: 'Quadril', pescoco: 'Pescoço', tornozelo: 'Tornozelo', impacto: 'Evitar impacto' };
export const LEVELS = ['', 'Iniciante', 'Intermediário', 'Avançado'];

type Pat = { label: string; breath: string; caution: string };
const EFF = (work: string, back: string) => `Inspire ao ${back}; expire ao ${work}, sem prender o ar por muito tempo.`;
const heavy = 'Aumente a carga só quando conseguir manter a posição do tronco do início ao fim da série.';
export const PATTERNS: Record<string, Pat> = {
  thrust: { label: 'Extensão de quadril na horizontal', breath: EFF('subir o quadril', 'descer'), caution: 'Suba pela força do quadril, não arqueando a lombar. Proteja o osso da bacia com uma almofada quando usar barra.' },
  hipExt: { label: 'Extensão de quadril isolada', breath: EFF('levar a perna para trás', 'retornar'), caution: 'Use amplitude que não obrigue a lombar a arquear.' },
  hipAbd: { label: 'Abdução de quadril', breath: EFF('afastar as pernas', 'fechar'), caution: 'Controle a volta; não jogue o corpo para ganhar amplitude.' },
  hipAdd: { label: 'Adução de quadril', breath: EFF('fechar as pernas', 'abrir'), caution: 'Comece com abertura confortável: a virilha pode estar pouco adaptada ao alongamento sob carga.' },
  hinge: { label: 'Dobradiça de quadril', breath: 'Inspire e firme o abdômen antes de descer; expire ao subir. Reinicie a respiração a cada repetição.', caution: heavy + ' Dor na lombar durante o movimento é sinal para parar e rever com um profissional.' },
  squat: { label: 'Agachamento', breath: 'Inspire e firme o abdômen no alto; expire ao passar da parte mais difícil da subida.', caution: heavy + ' Use travas de segurança ou acompanhamento em cargas altas.' },
  lunge: { label: 'Avanço / unilateral', breath: EFF('subir', 'descer'), caution: 'Domine o equilíbrio sem carga antes de segurar pesos.' },
  kneeExt: { label: 'Extensão de joelho', breath: EFF('estender os joelhos', 'retornar'), caution: 'Se houver desconforto na frente do joelho, reduza carga e amplitude e procure orientação.' },
  kneeFlex: { label: 'Flexão de joelho', breath: EFF('flexionar os joelhos', 'retornar'), caution: 'Retorne devagar; a fase de volta alonga o posterior sob carga.' },
  calf: { label: 'Flexão plantar', breath: 'Respire de forma contínua: expire ao subir e inspire ao descer.', caution: 'Aumente o volume aos poucos: panturrilha e tendão calcâneo reclamam de mudanças bruscas.' },
  dorsi: { label: 'Dorsiflexão', breath: 'Respiração contínua, sem prender o ar.', caution: 'Mantenha o movimento no tornozelo, sem balançar o corpo.' },
  vpull: { label: 'Puxada vertical', breath: EFF('puxar', 'retornar'), caution: 'Puxe à frente do rosto, nunca atrás da nuca se faltar mobilidade de ombro.' },
  hpull: { label: 'Remada horizontal', breath: EFF('puxar', 'retornar'), caution: 'Não use impulso do tronco para vencer a carga.' },
  pullover: { label: 'Extensão de ombro', breath: EFF('trazer os braços', 'retornar'), caution: 'Pare a amplitude antes de sentir o ombro forçado ou a lombar arquear.' },
  backExt: { label: 'Extensão de tronco', breath: EFF('subir', 'descer'), caution: 'Suba só até alinhar o corpo; não hiperestenda a coluna.' },
  shrug: { label: 'Elevação de escápulas', breath: EFF('elevar os ombros', 'descer'), caution: 'Não gire os ombros; suba e desça na vertical.' },
  hpress: { label: 'Empurrar na horizontal', breath: EFF('empurrar', 'descer'), caution: 'Em cargas altas, use travas ou acompanhamento. Evite abrir os cotovelos a 90° do tronco.' },
  ipress: { label: 'Empurrar inclinado', breath: EFF('empurrar', 'descer'), caution: 'Mantenha as escápulas apoiadas e o punho alinhado ao antebraço.' },
  fly: { label: 'Crucifixo / adução de ombro', breath: EFF('fechar os braços', 'abrir'), caution: 'Use carga moderada: o braço longo aumenta a exigência no ombro.' },
  vpress: { label: 'Empurrar na vertical', breath: EFF('empurrar para cima', 'descer'), caution: 'Mantenha costelas baixas; se faltar mobilidade, prefira a versão com halteres ou inclinada.' },
  lateral: { label: 'Abdução de ombro', breath: EFF('elevar', 'descer'), caution: 'Eleve até a altura do ombro. Se houver dor no arco, reduza a amplitude.' },
  front: { label: 'Flexão de ombro', breath: EFF('elevar', 'descer'), caution: 'Evite balançar o tronco para começar a repetição.' },
  rear: { label: 'Abdução horizontal de ombro', breath: EFF('abrir', 'retornar'), caution: 'Carga leve e movimento limpo: o trapézio tende a assumir com carga alta.' },
  rot: { label: 'Rotação de ombro', breath: 'Respiração contínua, expirando na rotação.', caution: 'Use carga leve. Não é exercício para buscar carga máxima.' },
  curl: { label: 'Flexão de cotovelo', breath: EFF('flexionar', 'descer'), caution: 'Mantenha o punho neutro; dor no cotovelo pede redução de carga.' },
  triExt: { label: 'Extensão de cotovelo', breath: EFF('estender', 'retornar'), caution: 'Mantenha o braço parado; dor no cotovelo pede redução de carga.' },
  wrist: { label: 'Flexão de punho', breath: 'Respiração contínua.', caution: 'Amplitude confortável e carga leve.' },
  dip: { label: 'Mergulho', breath: EFF('subir', 'descer'), caution: 'Desça só até onde o ombro permanece confortável.' },
  crunch: { label: 'Flexão de tronco', breath: EFF('enrolar o tronco', 'retornar'), caution: 'Não puxe a cabeça com as mãos. Em caso de lesão de disco, pós-parto recente ou gestação, siga orientação individual.' },
  legRaise: { label: 'Elevação de pernas', breath: EFF('elevar as pernas', 'descer'), caution: 'Se a lombar perder o apoio, reduza a amplitude ou flexione os joelhos.' },
  antiExt: { label: 'Estabilização anterior', breath: 'Respire de forma curta e contínua, sem soltar o abdômen.', caution: 'Termine a série quando a lombar começar a ceder.' },
  antiRot: { label: 'Estabilização contra rotação', breath: 'Expire no momento em que o braço ou a perna se afasta.', caution: 'O tronco deve permanecer imóvel; reduza a alavanca se necessário.' },
  rotation: { label: 'Rotação de tronco', breath: EFF('girar', 'voltar ao centro'), caution: 'Gire a partir das costelas, com controle, sem impulso.' },
  cardio: { label: 'Condicionamento', breath: 'Encontre um ritmo de respiração contínuo. Em intensidade moderada você consegue falar, mas não cantar.', caution: 'Aumente duração antes de intensidade. Dor no peito, tontura ou falta de ar fora do comum: pare e procure atendimento.' },
  stretch: { label: 'Alongamento', breath: 'Respire devagar e solte o ar ao aprofundar a posição.', caution: 'Vá até a tensão leve a moderada, nunca até a dor. Não faça balanços.' },
  mob: { label: 'Mobilidade ativa', breath: 'Respire acompanhando o movimento, sem pressa.', caution: 'Trabalhe na amplitude que você controla, sem dor.' },
};

const G: Record<string, Group> = { G: 'Glúteos', Q: 'Quadríceps', H: 'Posterior de coxa', P: 'Panturrilhas', C: 'Costas', T: 'Peito', O: 'Ombros', B: 'Bíceps', R: 'Tríceps', A: 'Abdômen', K: 'Cardio', M: 'Mobilidade' };

const RAW: Record<string, string> = {
G: `
elevacao-pelvica-barra|Elevação pélvica com barra (hip thrust)|hipThrust|glmax|ham,quad|BB,BN|2|thrust|Apoie a borda inferior das escápulas no banco e a barra acolchoada na dobra do quadril; pés na largura do quadril|Empurre o chão com os calcanhares e suba até tronco e coxas ficarem alinhados|Segure um instante com o queixo recolhido e desça controlando|Arquear a lombar no alto|Pés longe demais, levando o esforço para o posterior|quadril|c
elevacao-pelvica-maquina|Elevação pélvica na máquina|hipThrustMachine|glmax|ham,quad|MC|1|thrust|Ajuste o encosto na altura das escápulas e o apoio na dobra do quadril|Empurre com os calcanhares até alinhar tronco e coxas|Desça sem deixar o peso bater|Subir só metade da amplitude|Empurrar com a ponta dos pés|quadril|c
elevacao-pelvica-smith|Elevação pélvica no Smith|hipThrustSmith|glmax|ham,quad|SM,BN|1|thrust|Posicione o banco para a barra cair na dobra do quadril e proteja a região|Destrave e suba até alinhar tronco e coxas|Pause no alto e desça na mesma linha|Banco mal posicionado, forçando a lombar|Perder o contato das escápulas com o banco|quadril|c
elevacao-pelvica-unilateral|Elevação pélvica unilateral|hipThrustSingle|glmax|ham,glmed|BW,BN|2|thrust|Apoie as escápulas no banco e tire um pé do chão|Suba empurrando com o calcanhar da perna de apoio|Mantenha a bacia nivelada e desça devagar|Deixar um lado da bacia cair|Impulsionar com a perna livre|quadril|c
ponte-solo|Ponte de glúteos no solo|bridge|glmax|ham|BW|1|thrust|Deite de costas com joelhos flexionados e pés próximos do quadril|Contraia os glúteos e suba até alinhar joelho, quadril e ombro|Desça vértebra por vértebra, sem relaxar no chão|Empurrar com a lombar|Pés longe demais do quadril||c
ponte-halter|Ponte de glúteos com halter|bridgeDb|glmax|ham|DB|1|thrust|Deite e apoie o halter sobre a dobra do quadril, segurando com as mãos|Suba o quadril até alinhar com joelhos e ombros|Pause um segundo e desça controlando|Deixar o halter rolar para a barriga|Arquear a lombar no alto||c
ponte-elastico|Ponte com elástico nos joelhos|bridge|glmax,glmed|ham|EL|1|thrust|Coloque o elástico logo acima dos joelhos e deite de costas|Afaste levemente os joelhos e suba o quadril|Mantenha a tensão no elástico durante toda a descida|Deixar os joelhos fecharem|Subir rápido demais||c
coice-polia|Coice na polia|kickCable|glmax|ham|CB|1|hipExt|Prenda a tornozeleira na polia baixa e segure no apoio, tronco levemente inclinado|Leve a perna para trás até sentir o glúteo contrair|Volte devagar sem apoiar o pé|Arquear a lombar para ganhar altura|Girar o quadril para fora||i
coice-maquina|Coice na máquina|kickMachine|glmax|ham|MC|1|hipExt|Apoie o tronco e posicione o pé ou tornozelo no apoio|Empurre para trás e para cima sem mover a bacia|Retorne controlando o peso|Tirar o tronco do apoio|Usar carga que encurta o movimento||i
quatro-apoios|Glúteo em quatro apoios|donkey|glmax|ham|BW,EL|1|hipExt|Apoie mãos e joelhos, coluna neutra e abdômen firme|Eleve uma perna com o joelho flexionado, levando a sola do pé ao teto|Desça sem encostar o joelho no chão|Girar a bacia|Deixar a lombar afundar|punho|i
pull-through|Pull-through na polia|pullThrough|glmax,ham|low|CB|1|hinge|De costas para a polia baixa, segure a corda entre as pernas|Leve o quadril para trás com a coluna neutra|Estenda o quadril até ficar em pé, sem puxar com os braços|Agachar em vez de empurrar o quadril para trás|Inclinar o tronco para trás no final||c
abducao-maquina|Cadeira abdutora|abdMachine|glmed|glmax|MC|1|hipAbd|Sente com as costas apoiadas e os joelhos encostados nas almofadas|Afaste as pernas até onde a bacia permanecer parada|Volte devagar sem deixar o peso encostar|Usar impulso do tronco|Voltar soltando o peso||i
abducao-polia|Abdução na polia|abdCable|glmed|glmax|CB|1|hipAbd|De lado para a polia baixa, prenda a tornozeleira na perna de fora|Afaste a perna para o lado, com a ponta do pé para a frente|Volte devagar, mantendo o tronco parado|Inclinar o tronco para o lado|Girar a ponta do pé para cima||i
abducao-deitada|Abdução deitada de lado|abdLying|glmed|glmax|BW,EL|1|hipAbd|Deite de lado com o corpo alinhado|Eleve a perna de cima com o pé levemente para trás|Desça sem relaxar totalmente|Levar a perna para a frente do corpo|Rodar a bacia||i
ostra|Ostra com elástico (clamshell)|clam|glmed|glmax|EL|1|hipAbd|Deite de lado, joelhos flexionados e elástico acima deles|Abra o joelho de cima mantendo os pés unidos|Feche resistindo ao elástico|Rolar a bacia para trás|Abrir rápido usando impulso||i
caminhada-elastico|Caminhada lateral com elástico|bandWalk|glmed|glmax,quad|EL|1|hipAbd|Elástico acima dos joelhos, semiagache com o tronco firme|Dê um passo para o lado contra o elástico|Aproxime o outro pé sem perder a tensão|Deixar os joelhos caírem para dentro|Juntar totalmente os pés||i
step-up|Subida no banco (step-up)|stepUp|glmax,quad|ham,glmed|CX,DB|2|lunge|Apoie o pé inteiro na caixa, com altura que mantenha a bacia nivelada|Suba empurrando com a perna de cima|Desça devagar, controlando com a mesma perna|Impulsionar com o pé do chão|Joelho cair para dentro|joelho|c
levantamento-sumo|Levantamento terra sumô|deadliftSumo|glmax,quad,add|ham,low|BB|3|hinge|Pés afastados e pontas para fora, barra junto às canelas e mãos por dentro dos joelhos|Firme o tronco e empurre o chão, abrindo os joelhos|Finalize em pé sem jogar o tronco para trás|Quadril subir antes dos ombros|Joelhos fecharem|lombar,quadril|c
agachamento-sumo-kb|Agachamento sumô com kettlebell|squatSumo|glmax,add|quad|KB,DB|1|squat|Pés afastados com pontas para fora, peso entre as pernas|Desça com o tronco ereto e joelhos na direção dos pés|Suba empurrando o chão com o pé inteiro|Joelhos para dentro|Inclinar o tronco como no terra|quadril|c
hiperextensao-gluteo|Extensão de quadril no banco romano|backExt|glmax,ham|low|BN,BW|2|hinge|Ajuste o apoio logo abaixo da dobra do quadril|Desça flexionando o quadril com a coluna neutra|Suba contraindo glúteos até alinhar o corpo|Passar da linha do corpo no alto|Apoio alto demais, impedindo o quadril de dobrar|lombar|c
swing-kb|Swing com kettlebell|swing|glmax,ham|low,delta|KB|2|hinge|Com o peso à frente, leve-o para trás entre as pernas dobrando o quadril|Estenda o quadril com força e deixe o peso flutuar até a altura do peito|Guie a volta com o quadril, não com os braços|Agachar em vez de dobrar o quadril|Levantar o peso com os ombros|lombar|c
`,
Q: `
agachamento-livre|Agachamento livre com barra|squatBack|quad,glmax|ham,add,low|BB|2|squat|Barra apoiada no trapézio, pés na largura dos ombros|Desça flexionando joelhos e quadril, até a profundidade que você controla|Suba empurrando o chão, com peito e quadril subindo juntos|Joelhos caírem para dentro|Calcanhares saírem do chão|lombar,joelho|c
agachamento-frontal|Agachamento frontal|squatFront|quad|glmax,low,abs|BB|3|squat|Apoie a barra na frente dos ombros com cotovelos altos|Desça com o tronco o mais vertical possível|Suba mantendo os cotovelos altos|Deixar os cotovelos caírem|Arredondar a parte alta das costas|punho,joelho|c
agachamento-goblet|Agachamento goblet|squatGoblet|quad,glmax|abs,add|DB,KB|1|squat|Segure o peso junto ao peito, com cotovelos para baixo|Desça entre os joelhos, com o tronco firme|Suba com o pé inteiro apoiado|Afastar o peso do corpo|Subir na ponta dos pés|joelho|c
agachamento-corporal|Agachamento com peso corporal|squatBody|quad,glmax|add|BW|1|squat|Pés na largura dos ombros e braços à frente para equilibrar|Sente para trás e para baixo com controle|Volte à posição em pé sem travar com força|Joelhos para dentro|Descer rápido demais|joelho|c
agachamento-smith|Agachamento no Smith|squatSmith|quad,glmax|add|SM|1|squat|Barra no trapézio e pés um pouco à frente do corpo|Destrave e desça até onde a lombar permanece neutra|Suba empurrando o pé inteiro|Pés muito à frente sem apoio firme|Girar a bacia no fundo|joelho|c
agachamento-caixa|Agachamento na caixa|squatBox|quad,glmax|ham,low|BB,CX|2|squat|Posicione a caixa atrás do corpo em altura que você controla|Desça até tocar a caixa sem relaxar|Suba sem balançar o tronco|Despencar sobre a caixa|Balançar para subir|lombar,joelho|c
agachamento-salto|Agachamento com salto|squatJump|quad,glmax|calf|BW|2|squat|Agache até uma profundidade confortável|Salte estendendo quadril, joelhos e tornozelos|Aterrisse com suavidade, já absorvendo no agachamento|Aterrissar com pernas rígidas|Joelhos para dentro na queda|joelho,tornozelo,impacto|c
hack|Agachamento hack|hack|quad|glmax|MC|2|squat|Costas e quadril apoiados, pés no meio da plataforma|Desça até onde a lombar continua apoiada|Suba sem travar os joelhos com força|Tirar o quadril do encosto|Descer sem controle|joelho|c
pendulo|Agachamento pêndulo|pendulum|quad|glmax|MC|2|squat|Encaixe os ombros nas almofadas e apoie as costas|Desça seguindo o arco da máquina|Suba empurrando com o pé inteiro|Calcanhar levantar|Encurtar a amplitude por excesso de carga|joelho|c
leg-press-45|Leg press 45°|legPress45|quad,glmax|ham,add|MC|1|squat|Pés na largura do quadril, lombar e bacia apoiadas|Desça até onde a bacia não enrola|Empurre sem travar os joelhos|Bacia sair do encosto no fundo|Joelhos fecharem|joelho|c
leg-press-horizontal|Leg press horizontal|legPressH|quad,glmax|ham|MC|1|squat|Ajuste o banco para começar com joelhos flexionados e costas apoiadas|Empurre a plataforma até quase estender os joelhos|Volte devagar|Travar os joelhos com impacto|Empurrar só com a ponta dos pés|joelho|c
isometria-parede|Isometria na parede|wallSit|quad|glmax|BW|1|squat|Encoste as costas na parede e desça até uma altura confortável|Mantenha joelhos alinhados com os pés|Segure respirando normalmente|Apoiar as mãos nas coxas|Prender a respiração|joelho|t
sissy|Agachamento sissy|sissy|quad|hipf|BW|3|kneeExt|Segure em um apoio firme e suba nos calcanhares|Incline o corpo para trás levando os joelhos à frente|Volte contraindo a frente da coxa|Dobrar o quadril|Descer além do que controla|joelho|i
cadeira-extensora|Cadeira extensora|legExt|quad||MC|1|kneeExt|Alinhe o joelho ao eixo da máquina e o apoio acima do tornozelo|Estenda os joelhos sem tirar o quadril do banco|Desça devagar até a flexão confortável|Usar impulso|Soltar o peso na volta|joelho|i
passada-estatica|Agachamento afundo (split)|splitLunge|quad,glmax|ham,add|DB,BW|1|lunge|Dê um passo à frente e mantenha os pés em trilhos paralelos|Desça na vertical até o joelho de trás chegar perto do chão|Suba empurrando com o pé da frente|Pés na mesma linha, sem equilíbrio|Joelho da frente cair para dentro|joelho|c
passada-andando|Passada andando|walkLunge|quad,glmax|ham,add,glmed|DB,BW|2|lunge|Em pé, dê um passo longo à frente|Desça controlando até o joelho de trás se aproximar do chão|Empurre com a perna da frente e avance com a outra|Passo curto demais|Tronco cair para a frente|joelho|c
avanco-reverso|Avanço reverso|revLunge|glmax,quad|ham|DB,BW|1|lunge|Em pé, leve um pé para trás apoiando a ponta|Desça com o peso na perna da frente|Volte à posição inicial empurrando o pé da frente|Empurrar com a perna de trás|Perder o alinhamento do joelho|joelho|c
avanco-smith|Afundo no Smith|lungeSmith|quad,glmax|ham|SM|2|lunge|Posicione um pé à frente e outro atrás, barra no trapézio|Desça na vertical seguindo o trilho|Suba com o pé da frente inteiro no chão|Base curta demais|Apoiar o peso no pé de trás|joelho|c
bulgaro|Agachamento búlgaro|bulgarian|quad,glmax|ham,add|DB,BN|2|lunge|Apoie o peito do pé de trás no banco e avance o pé da frente|Desça flexionando joelho e quadril com controle|Suba pela perna da frente|Banco alto demais|Joelho cair para dentro|joelho,quadril|c
descida-step|Descida no step|stepDown|quad|glmed,glmax|CX,BW|1|lunge|Em pé na caixa, deixe um pé livre à frente|Flexione a perna de apoio até o calcanhar quase tocar o chão|Volte sem impulso do pé livre|Bacia cair para o lado|Descer rápido|joelho|c
adutora|Cadeira adutora|addMachine|add||MC|1|hipAdd|Ajuste a abertura inicial de forma confortável|Feche as pernas com controle|Volte devagar até a abertura inicial|Abrir além do confortável|Bater os apoios||i
`,
H: `
stiff-barra|Levantamento romeno com barra|rdlBar|ham,glmax|low,fore|BB|2|hinge|Em pé, barra junto às coxas e joelhos levemente flexionados|Leve o quadril para trás deslizando a barra rente às pernas|Suba contraindo glúteos quando sentir o posterior alongado|Arredondar a coluna|Afastar a barra do corpo|lombar|c
stiff-halteres|Levantamento romeno com halteres|rdlDb|ham,glmax|low,fore|DB|1|hinge|Halteres à frente das coxas, joelhos levemente flexionados|Empurre o quadril para trás mantendo a coluna neutra|Volte à posição em pé sem hiperestender|Transformar em agachamento|Olhar para cima e forçar o pescoço|lombar|c
stiff-unilateral|Levantamento romeno unilateral|rdlSingle|ham,glmax|glmed,low|DB,KB|2|hinge|Apoie-se em uma perna com o joelho destravado|Incline o tronco enquanto a perna livre sobe atrás|Volte com a bacia voltada para o chão|Abrir a bacia para o lado|Perder o equilíbrio por ir rápido|lombar|c
levantamento-terra|Levantamento terra convencional|deadlift|ham,glmax,low|quad,lats,trap,fore|BB|3|hinge|Pés sob a barra, segure por fora das pernas e deixe as costas firmes|Empurre o chão mantendo a barra junto ao corpo|Finalize em pé e devolva a barra com controle|Arredondar a coluna ao sair do chão|Puxar com os braços flexionados|lombar|c
terra-hexagonal|Levantamento terra com barra hexagonal|deadliftHex|quad,glmax|ham,low,trap,fore|BB|2|hinge|Entre na barra e segure no centro das pegadas|Empurre o chão com o tronco firme|Desça controlando quadril e joelhos|Quadril subir sozinho|Balançar a barra|lombar|c
bom-dia|Bom dia com barra|goodMorning|ham,low|glmax|BB|3|hinge|Barra no trapézio, joelhos levemente flexionados|Leve o quadril para trás inclinando o tronco com a coluna neutra|Volte contraindo glúteos e posterior|Usar carga alta cedo demais|Arredondar a coluna|lombar|c
mesa-flexora|Mesa flexora|legCurlLying|ham|calf|MC|1|kneeFlex|Deite com os joelhos logo fora do banco e o apoio acima do calcanhar|Flexione os joelhos levando os calcanhares ao glúteo|Volte devagar até quase estender|Levantar o quadril|Soltar o peso na volta||i
cadeira-flexora|Cadeira flexora|legCurlSeated|ham|calf|MC|1|kneeFlex|Ajuste o apoio das coxas e alinhe o joelho ao eixo|Flexione os joelhos puxando o apoio para baixo|Retorne controlando até estender|Escorregar no banco|Encurtar a volta||i
flexora-em-pe|Flexora em pé unilateral|legCurlStanding|ham|calf|MC,CB|1|kneeFlex|Apoie-se e coloque o rolo acima do calcanhar|Flexione um joelho sem mover a coxa|Volte devagar|Levar o joelho à frente|Inclinar o tronco||i
nordica|Flexão nórdica|nordic|ham|glmax,calf|BW|3|kneeFlex|Ajoelhe com os tornozelos presos com firmeza|Desça o corpo reto, resistindo o máximo possível|Use as mãos para amortecer e ajudar a voltar|Dobrar o quadril|Fazer muitas repetições na primeira vez|joelho|c
flexora-bola|Flexão de joelhos na bola|ballCurl|ham,glmax|calf|BO|2|kneeFlex|Deite com os calcanhares na bola e eleve o quadril|Puxe a bola em direção ao quadril|Estenda as pernas sem deixar o quadril cair|Quadril cair na volta|Movimento apressado||c
`,
P: `
panturrilha-em-pe|Panturrilha em pé na máquina|calfStand|calf|sol|MC|1|calf|Ombros sob as almofadas e pontas dos pés apoiadas|Suba o máximo que conseguir na ponta dos pés|Desça devagar até sentir alongar|Quicar embaixo|Flexionar os joelhos para ajudar|tornozelo|i
panturrilha-smith|Panturrilha no Smith|calfSmith|calf|sol|SM|1|calf|Barra no trapézio e corpo alinhado|Eleve os calcanhares com joelhos estendidos|Desça controlando|Balançar o corpo|Amplitude curta|tornozelo|i
panturrilha-halteres|Panturrilha em pé com halteres|calfDb|calf|sol|DB,BW|1|calf|Segure os halteres ao lado do corpo|Suba na ponta dos pés e pause|Desça em dois a três segundos|Subir sem pausar|Jogar o peso para fora do pé|tornozelo|i
panturrilha-unilateral|Panturrilha unilateral no degrau|calfSingle|calf|sol|CX,BW|1|calf|Apoie a ponta de um pé no degrau e segure em algo firme|Desça o calcanhar abaixo do degrau|Suba até o ponto mais alto e pause|Usar os braços para puxar|Dobrar o joelho|tornozelo|i
panturrilha-sentada|Panturrilha sentada|calfSeated|sol|calf|MC|1|calf|Joelhos flexionados sob o apoio e pontas dos pés na base|Eleve os calcanhares o máximo possível|Desça até alongar com controle|Quicar|Carga que encurta o movimento|tornozelo|i
panturrilha-leg|Panturrilha no leg press|calfPress|calf|sol|MC|1|calf|Pontas dos pés na borda inferior da plataforma, joelhos quase estendidos|Empurre a plataforma com a ponta dos pés|Volte até sentir alongar|Destravar a máquina sem firmeza|Dobrar e estender os joelhos|tornozelo|i
tibial-parede|Elevação de ponta dos pés na parede|tibial|tib||BW|1|dorsi|Encoste as costas na parede com os pés à frente|Eleve as pontas dos pés mantendo os calcanhares no chão|Desça devagar|Dobrar o quadril|Movimento curto||i
`,
C: `
barra-fixa|Barra fixa pronada|pullUp|lats|mid,bi,fore|PB,BW|3|vpull|Segure a barra um pouco além da largura dos ombros|Puxe levando o peito em direção à barra|Desça até quase estender os cotovelos|Balançar as pernas|Encolher os ombros|ombro,cotovelo|c
barra-supinada|Barra fixa supinada|chinUp|lats,bi|mid,fore|PB,BW|3|vpull|Segure com as palmas voltadas para você, na largura dos ombros|Puxe até o queixo passar a barra|Desça com controle|Meia amplitude|Impulso com o quadril|ombro,cotovelo|c
barra-assistida|Barra fixa assistida|pullUpAssist|lats|mid,bi|MC,EL|1|vpull|Ajuste a assistência e apoie os joelhos|Puxe o corpo até o peito se aproximar da barra|Desça devagar até estender|Assistência maior do que precisa|Soltar o corpo na descida|ombro|c
puxada-frontal|Puxada frontal|pulldown|lats|mid,bi,deltp|CB|1|vpull|Prenda as coxas e segure a barra além da largura dos ombros|Puxe em direção ao alto do peito, com os cotovelos para baixo|Volte até alongar as costas|Puxar atrás da nuca|Jogar o tronco para trás|ombro|c
puxada-neutra|Puxada com pegada neutra|pulldownClose|lats|mid,bi|CB|1|vpull|Segure o triângulo com as palmas voltadas uma para a outra|Puxe até o alto do peito com leve inclinação do tronco|Retorne com controle|Transformar em remada|Encolher os ombros||c
puxada-unilateral|Puxada unilateral|pulldownSingle|lats|mid,bi|CB|1|vpull|Segure a alça com um braço e estabilize o tronco|Puxe o cotovelo em direção ao quadril|Volte até alongar sem girar|Rodar o tronco|Puxar só com o braço||c
pulldown-braco-reto|Pulldown com braços estendidos|straightArm|lats|tri,deltp,abs|CB|1|pullover|Incline levemente o tronco com os braços quase estendidos|Leve a barra em arco até as coxas|Volte até a altura da cabeça|Flexionar os cotovelos|Balançar o tronco|ombro|i
remada-curvada|Remada curvada com barra|rowBar|mid,lats|deltp,bi,low|BB|2|hpull|Dobre o quadril com coluna neutra e barra sob os ombros|Puxe a barra em direção ao abdômen|Desça sem mudar o ângulo do tronco|Levantar o tronco a cada repetição|Arredondar as costas|lombar|c
remada-cavalinho|Remada cavalinho|rowT|mid,lats|deltp,bi,low|BB|2|hpull|Posicione-se sobre a barra com o tronco inclinado e firme|Puxe em direção ao abdômen|Desça até estender os braços|Tronco subir junto|Encurtar a descida|lombar|c
remada-serrote|Remada unilateral (serrote)|rowSingle|lats,mid|deltp,bi|DB,BN|1|hpull|Apoie um joelho e uma mão no banco, coluna neutra|Puxe o halter levando o cotovelo ao quadril|Desça até alongar sem girar|Rodar o tronco|Encolher o ombro||c
remada-baixa|Remada baixa na polia|rowCable|mid,lats|bi,deltp|CB|1|hpull|Sente com joelhos levemente flexionados e tronco ereto|Puxe a alça até o abdômen aproximando as escápulas|Volte alongando sem arredondar a lombar|Balançar o tronco|Ombros subirem||c
remada-maquina|Remada na máquina|rowMachine|mid,lats|bi,deltp|MC|1|hpull|Apoie o peito e ajuste o banco para as alças na altura do tronco|Puxe levando os cotovelos para trás|Retorne até estender os braços|Descolar o peito do apoio|Soltar o peso||c
remada-apoiada|Remada com peito apoiado|rowIncline|mid|lats,deltp,bi|DB,BN|1|hpull|Deite de frente em um banco inclinado|Puxe os halteres com os cotovelos afastados na medida confortável|Desça até alongar|Levantar o peito do banco|Usar impulso||c
remada-invertida|Remada invertida|rowInverted|mid,lats|bi,deltp,abs|BW|2|hpull|Segure uma barra fixa na altura da cintura com o corpo alinhado|Puxe o peito até a barra|Desça mantendo o corpo reto|Quadril cair|Pescoço ir à frente||c
remada-elastico|Remada com elástico|rowBand|mid,lats|bi,deltp|EL|1|hpull|Prenda o elástico em ponto firme na altura do abdômen|Puxe levando os cotovelos para trás|Volte resistindo ao elástico|Prender o elástico em local instável|Encolher os ombros||c
pullover-halter|Pullover com halter|pullover|lats,chest|tri,serr|DB,BN|2|pullover|Deite com o halter acima do peito, cotovelos levemente flexionados|Leve o halter para trás em arco|Volte até acima do peito|Arquear a lombar|Dobrar demais os cotovelos|ombro|i
extensao-lombar|Extensão lombar no banco|backExt|low|glmax,ham|BN,BW|1|backExt|Ajuste o apoio na bacia e prenda os pés|Desça com controle|Suba até alinhar o tronco às pernas|Hiperestender no alto|Usar impulso|lombar|c
super-homem|Extensão no solo (super-homem)|superman|low|glmax,deltp|BW|1|backExt|Deite de bruços com braços à frente|Eleve levemente braços e pernas|Segure um instante e desça|Subir alto demais|Forçar o pescoço para cima|lombar|c
encolhimento|Encolhimento com halteres|shrug|trap|fore|DB,BB|1|shrug|Em pé com os halteres ao lado do corpo|Eleve os ombros em direção às orelhas|Pause e desça devagar|Girar os ombros|Flexionar os cotovelos|pescoco|i
`,
T: `
supino-reto|Supino reto com barra|benchBar|chest|tri,delta|BB,BN|2|hpress|Deite com escápulas firmes no banco e pés no chão|Desça a barra até a parte média ou baixa do peito|Empurre até estender os cotovelos|Tirar o quadril do banco|Quicar a barra no peito|ombro,punho|c
supino-halteres|Supino reto com halteres|benchDb|chest|tri,delta|DB,BN|1|hpress|Halteres acima do peito, punhos alinhados|Desça ao lado do peito, com cotovelos em diagonal|Empurre aproximando os halteres sem bater|Cotovelos totalmente abertos|Perder a firmeza das escápulas|ombro|c
supino-chao|Supino no chão com halteres|benchFloor|chest,tri|delta|DB|1|hpress|Deite no chão com joelhos flexionados|Desça até o braço tocar o chão com suavidade|Pause e empurre|Bater os cotovelos no chão|Punho dobrado para trás||c
supino-inclinado-barra|Supino inclinado com barra|inclineBar|upchest,chest|delta,tri|BB,BN|2|ipress|Banco em inclinação leve a moderada, escápulas firmes|Desça a barra até o alto do peito|Empurre na vertical|Inclinação alta demais, virando desenvolvimento|Cotovelos abertos demais|ombro|c
supino-inclinado-halteres|Supino inclinado com halteres|inclineDb|upchest,chest|delta,tri|DB,BN|1|ipress|Halteres na linha do alto do peito|Desça com cotovelos em diagonal|Empurre até acima dos ombros|Arquear demais a lombar|Amplitude curta|ombro|c
supino-inclinado-smith|Supino inclinado no Smith|inclineSmith|upchest,chest|delta,tri|SM,BN|1|ipress|Alinhe o banco para a barra chegar ao alto do peito|Destrave e desça com controle|Empurre sem perder o apoio das escápulas|Banco desalinhado|Travar os cotovelos com impacto|ombro|c
supino-declinado|Supino declinado|decline|chest|tri,delta|BB,BN|2|hpress|Prenda os pés e deite com as escápulas firmes|Desça a barra até a parte baixa do peito|Empurre até estender|Fazer sem acompanhamento em carga alta|Descer em direção ao pescoço|ombro|c
supino-maquina|Supino na máquina|chestMachine|chest|tri,delta|MC|1|hpress|Ajuste o banco com as alças na altura do meio do peito|Empurre até quase estender os cotovelos|Volte devagar sem bater o peso|Ombros irem à frente|Banco baixo demais||c
crucifixo|Crucifixo com halteres|flyDb|chest|delta|DB,BN|2|fly|Deite no banco com halteres acima do peito e cotovelos levemente flexionados|Abra os braços em arco até a altura do peito|Feche em arco, sem encostar os halteres|Descer além do conforto do ombro|Transformar em supino|ombro|i
peck-deck|Voador (peck deck)|pecDeck|chest|delta|MC|1|fly|Ajuste o banco com braços na altura do peito|Feche os braços à frente do corpo|Abra devagar até alongar com conforto|Tirar as costas do encosto|Abrir além do conforto|ombro|i
crossover-alto|Crossover polia alta|crossHigh|chest|delta|CB|1|fly|Polias acima dos ombros, um passo à frente e tronco firme|Traga as mãos para baixo e para o centro|Volte em arco controlado|Virar extensão de tríceps|Balançar o tronco|ombro|i
crossover-baixo|Crossover polia baixa|crossLow|upchest|delta|CB|1|fly|Polias baixas, braços abertos ao lado do corpo|Suba as mãos em arco até a altura do peito|Desça devagar|Elevar os ombros|Flexionar demais os cotovelos|ombro|i
flexao|Flexão de braços|pushUp|chest|tri,delta,abs|BW|2|hpress|Mãos um pouco além dos ombros e corpo em linha reta|Desça até o peito se aproximar do chão|Empurre o chão mantendo o abdômen firme|Quadril cair|Cotovelos a 90° do tronco|punho,ombro|c
flexao-joelhos|Flexão com joelhos apoiados|pushUpKnee|chest|tri,delta|BW|1|hpress|Apoie joelhos e mãos, com tronco e coxas alinhados|Desça o peito com controle|Empurre até estender os braços|Dobrar o quadril|Descer só a cabeça|punho|c
flexao-inclinada|Flexão com mãos elevadas|pushUpIncline|chest|tri,delta,abs|BW,BN|1|hpress|Apoie as mãos em um banco firme|Desça o peito até perto do apoio|Empurre mantendo o corpo reto|Apoio instável|Quadril cair|punho|c
paralelas|Mergulho nas paralelas|dips|chest,tri|delta|PA,BW|3|dip|Apoie-se com braços estendidos e tronco inclinado à frente|Desça até uma profundidade confortável para o ombro|Suba sem balançar|Descer além do controle|Ombros subirem às orelhas|ombro|c
`,
O: `
desenvolvimento-barra|Desenvolvimento em pé com barra|ohpBar|delta,deltl|tri,trap,abs|BB|2|vpress|Barra na altura dos ombros, abdômen e glúteos firmes|Empurre para cima passando rente ao rosto|Finalize com a barra acima da cabeça e desça controlando|Arquear a lombar|Empurrar a barra para a frente|ombro,lombar|c
desenvolvimento-halteres|Desenvolvimento sentado com halteres|ohpDb|delta,deltl|tri|DB,BN|1|vpress|Sente com as costas apoiadas e halteres na altura das orelhas|Empurre para cima sem bater os halteres|Desça até a altura confortável|Descolar as costas|Descer pouco|ombro|c
desenvolvimento-maquina|Desenvolvimento na máquina|ohpMachine|delta,deltl|tri|MC|1|vpress|Ajuste o banco com as alças na altura dos ombros|Empurre para cima sem travar com força|Volte devagar|Encolher os ombros|Banco baixo demais|ombro|c
arnold|Desenvolvimento Arnold|arnold|delta,deltl|tri|DB,BN|2|vpress|Comece com halteres à frente do rosto e palmas para você|Gire e empurre para cima ao mesmo tempo|Desça desfazendo o giro|Girar rápido com carga alta|Arquear a lombar|ombro|c
elevacao-lateral|Elevação lateral com halteres|lateral|deltl|trap|DB|1|lateral|Halteres ao lado do corpo, cotovelos levemente flexionados|Eleve até a altura dos ombros|Desça devagar|Balançar o tronco|Subir encolhendo os ombros|ombro|i
elevacao-lateral-polia|Elevação lateral na polia|lateralCable|deltl|trap|CB|1|lateral|De lado para a polia baixa, segure com a mão de fora|Eleve o braço até a altura do ombro|Desça resistindo ao cabo|Girar o tronco|Dobrar demais o cotovelo|ombro|i
elevacao-lateral-maquina|Elevação lateral na máquina|lateralMachine|deltl|trap|MC|1|lateral|Apoie os braços nas almofadas|Eleve até a altura dos ombros|Volte devagar|Empurrar com as mãos|Encolher os ombros|ombro|i
elevacao-frontal|Elevação frontal|frontRaise|delta|deltl|DB,BB|1|front|Halteres à frente das coxas|Eleve até a altura dos ombros|Desça com controle|Usar impulso|Subir além do necessário|ombro|i
crucifixo-inverso|Crucifixo inverso com halteres|rearFly|deltp|mid|DB|1|rear|Incline o tronco com a coluna neutra e halteres abaixo do peito|Abra os braços em arco até a linha dos ombros|Desça devagar|Puxar com as escápulas primeiro|Levantar o tronco||i
voador-inverso|Voador inverso na máquina|rearMachine|deltp|mid|MC|1|rear|Peito apoiado e alças na altura dos ombros|Abra os braços até a linha do corpo|Volte controlando|Encolher os ombros|Tirar o peito do apoio||i
face-pull|Face pull|facePull|deltp,mid|cuff,trap|CB,EL|1|rear|Polia na altura do rosto, segure a corda com polegares para trás|Puxe em direção ao rosto abrindo os cotovelos|Volte até estender os braços|Inclinar o tronco para trás|Cotovelos caírem||i
remada-alta|Remada alta|uprightRow|deltl,trap|bi|BB,DB,CB|2|lateral|Pegada na largura dos ombros ou maior|Puxe levando os cotovelos para fora, até a altura confortável|Desça devagar|Pegada muito fechada|Subir cotovelos acima dos ombros|ombro|c
landmine|Desenvolvimento landmine|landmine|delta,upchest|tri,serr|BB|1|vpress|Segure a ponta da barra na altura do ombro|Empurre para cima e à frente|Volte controlando até o ombro|Girar o tronco|Arquear a lombar||c
rotacao-externa|Rotação externa na polia|extRot|cuff|deltp|CB,EL|1|rot|Cotovelo junto ao corpo a 90°|Gire o antebraço para fora|Volte devagar|Afastar o cotovelo do corpo|Carga alta||i
flexao-pike|Flexão pike|pike|delta|tri,trap|BW|2|vpress|Quadril alto formando um V invertido|Desça a cabeça em direção ao chão à frente das mãos|Empurre voltando à posição|Abaixar o quadril|Apoiar a cabeça com força|punho,ombro,pescoco|c
`,
B: `
rosca-barra|Rosca direta com barra|curlBar|bi|brach,fore|BB|1|curl|Em pé com os cotovelos ao lado do corpo|Flexione sem mover os cotovelos|Desça até quase estender|Balançar o tronco|Cotovelos irem à frente|cotovelo,punho|i
rosca-w|Rosca com barra W|curlEz|bi|brach,fore|BB|1|curl|Segure nas curvas da barra com punhos confortáveis|Flexione mantendo os cotovelos parados|Desça devagar|Encurtar a descida|Usar impulso|cotovelo|i
rosca-halteres|Rosca direta com halteres|curlDb|bi|brach,fore|DB|1|curl|Halteres ao lado do corpo com palmas à frente|Flexione os dois braços juntos|Desça com controle|Balançar|Cotovelos abrirem|cotovelo|i
rosca-alternada|Rosca alternada|curlAlt|bi|brach,fore|DB|1|curl|Halteres ao lado do corpo|Flexione um braço girando a palma para cima|Desça enquanto o outro inicia|Girar o tronco|Apressar a descida|cotovelo|i
rosca-martelo|Rosca martelo|curlHammer|brach,bi|fore|DB|1|curl|Palmas voltadas para o corpo|Flexione mantendo a pegada neutra|Desça devagar|Balançar o tronco|Cotovelos irem à frente|cotovelo|i
rosca-polia|Rosca na polia baixa|curlCable|bi|brach,fore|CB|1|curl|Fique próximo da polia com cotovelos fixos|Flexione até contrair o bíceps|Volte resistindo ao cabo|Afastar-se demais|Inclinar para trás|cotovelo|i
rosca-inclinada|Rosca no banco inclinado|curlIncline|bi|brach|DB,BN|2|curl|Deite no banco inclinado com os braços pendentes|Flexione sem levar o cotovelo à frente|Desça até alongar|Desencostar os ombros|Carga alta demais|cotovelo,ombro|i
rosca-scott|Rosca Scott|preacher|bi|brach|BB,DB,BN|2|curl|Apoie os braços no banco Scott|Flexione até perto da vertical|Desça sem estender com impacto|Estender bruscamente|Levantar os braços do apoio|cotovelo|i
rosca-concentrada|Rosca concentrada|concentration|bi|brach|DB|1|curl|Sente e apoie o braço na parte interna da coxa|Flexione sem mover o braço|Desça devagar|Empurrar com o ombro|Encurtar o movimento|cotovelo|i
rosca-maquina|Rosca na máquina|curlMachine|bi|brach|MC|1|curl|Alinhe os cotovelos ao eixo da máquina|Flexione até contrair|Volte com controle|Levantar os cotovelos|Soltar o peso|cotovelo|i
rosca-punho|Rosca de punho|wristCurl|fore||DB,BB|1|wrist|Apoie os antebraços nas coxas com as mãos livres|Flexione os punhos para cima|Desça devagar|Mover o antebraço|Carga alta|punho|i
`,
R: `
triceps-polia|Tríceps na polia|pushdown|tri||CB|1|triExt|Cotovelos junto ao corpo e tronco levemente inclinado|Estenda os cotovelos até embaixo|Volte até cerca de 90°|Mover os cotovelos|Empurrar com o corpo|cotovelo|i
triceps-frances|Tríceps francês com halter|ohExtDb|tri||DB|1|triExt|Segure o halter acima da cabeça com as duas mãos|Desça atrás da cabeça flexionando os cotovelos|Estenda sem arquear a lombar|Cotovelos abrirem demais|Arquear a lombar|cotovelo,ombro|i
triceps-testa-polia|Tríceps acima da cabeça na polia|ohExtCable|tri||CB|1|triExt|De costas para a polia, segure a corda atrás da cabeça|Estenda os cotovelos à frente|Volte até alongar|Mover os braços junto|Perder a firmeza do tronco|cotovelo,ombro|i
triceps-testa|Tríceps testa|skull|tri||BB,DB,BN|2|triExt|Deite com a barra acima do peito e braços quase verticais|Flexione os cotovelos levando a barra perto da testa ou logo atrás|Estenda sem mover os braços|Cotovelos abrirem|Descer sem controle em direção ao rosto|cotovelo|i
triceps-coice|Tríceps coice|triKick|tri|deltp|DB|1|triExt|Incline o tronco e alinhe o braço ao corpo|Estenda o cotovelo para trás|Volte devagar|Balançar o braço inteiro|Carga alta demais|cotovelo|i
supino-fechado|Supino com pegada fechada|benchClose|tri|chest,delta|BB,BN|2|hpress|Pegada na largura dos ombros|Desça com os cotovelos próximos do corpo|Empurre até estender|Pegada estreita demais, forçando os punhos|Quicar no peito|punho,ombro|c
mergulho-banco|Mergulho no banco|benchDip|tri|chest,delta|BW,BN|1|dip|Mãos na borda do banco e quadril próximo dele|Desça flexionando os cotovelos para trás|Suba até quase estender|Afastar o quadril do banco|Descer fundo demais|ombro|c
flexao-diamante|Flexão com mãos próximas|pushUpDiamond|tri,chest|delta,abs|BW|2|hpress|Mãos próximas, abaixo do peito|Desça com os cotovelos junto ao corpo|Empurre mantendo o corpo alinhado|Quadril cair|Mãos muito à frente|punho,cotovelo|c
`,
A: `
abdominal-supra|Abdominal curto (crunch)|crunch|abs|obl|BW|1|crunch|Deite com joelhos flexionados e mãos ao lado da cabeça|Enrole o tronco tirando as escápulas do chão|Desça devagar|Puxar o pescoço|Subir com impulso|pescoco|i
abdominal-maquina|Abdominal na máquina|crunchMachine|abs|obl|MC|1|crunch|Ajuste o banco e segure as alças|Flexione o tronco aproximando costelas e bacia|Volte com controle|Puxar com os braços|Dobrar só o quadril||i
abdominal-polia|Abdominal na polia ajoelhado|crunchCable|abs|obl|CB|2|crunch|Ajoelhe segurando a corda ao lado da cabeça|Enrole a coluna levando os cotovelos às coxas|Volte até alongar o abdômen|Sentar sobre os calcanhares|Puxar com os braços|joelho|i
elevacao-pernas|Elevação de pernas no solo|legRaise|abs,hipf|obl|BW|2|legRaise|Deite com as pernas estendidas e mãos ao lado|Eleve as pernas até a vertical|Desça até onde a lombar mantém o apoio|Lombar sair do chão|Descer rápido|lombar|i
elevacao-joelhos-barra|Elevação de joelhos na barra|hangRaise|abs,hipf|obl,fore|PB|2|legRaise|Pendure-se com ombros ativos|Eleve os joelhos levando a bacia para cima|Desça sem balançar|Balançar|Só dobrar o quadril|ombro|i
abdominal-infra|Abdominal reverso|reverseCrunch|abs|obl,hipf|BW|1|legRaise|Deite com quadris e joelhos flexionados|Tire a bacia do chão levando os joelhos ao peito|Desça devagar|Usar impulso das pernas|Descer sem controle||i
prancha|Prancha frontal|plank|abs|obl,serr,glmax|BW|1|antiExt|Apoie antebraços e pontas dos pés com o corpo alinhado|Contraia abdômen e glúteos|Mantenha respirando|Quadril cair ou subir demais|Prender a respiração|ombro|t
prancha-lateral|Prancha lateral|sidePlank|obl|glmed,abs|BW|2|antiRot|Apoie o antebraço sob o ombro, corpo de lado|Eleve o quadril até alinhar o corpo|Mantenha sem girar|Quadril cair|Ombro afundar|ombro|t
dead-bug|Dead bug|deadBug|abs|obl,hipf|BW|1|antiRot|Deite com braços para cima e joelhos a 90°|Estenda uma perna e o braço oposto|Volte e alterne sem perder o apoio lombar|Lombar sair do chão|Ir rápido||i
bird-dog|Bird dog|birdDog|low,abs|glmax,deltp|BW|1|antiRot|Em quatro apoios com a coluna neutra|Estenda um braço e a perna oposta|Pause, volte e alterne|Girar a bacia|Elevar demais a perna|punho|i
bicicleta-abdominal|Abdominal bicicleta|bicycle|obl,abs|hipf|BW|1|rotation|Tire as escápulas do chão, mãos ao lado da cabeça|Aproxime um cotovelo do joelho oposto|Alterne com controle|Puxar o pescoço|Pedalar rápido demais|pescoco|i
russian-twist|Rotação russa|russian|obl|abs,hipf|BW,DB|2|rotation|Sente com o tronco levemente inclinado|Gire as costelas para um lado|Passe pelo centro e vá ao outro lado|Mover só os braços|Arredondar a lombar|lombar|i
pallof|Pallof press|pallof|obl,abs|serr|CB,EL|1|antiRot|De lado para a polia, segure a alça junto ao peito|Estenda os braços à frente sem deixar o tronco girar|Volte ao peito com controle|Girar o tronco|Ficar perto demais da polia||i
roda-abdominal|Roda abdominal|abWheel|abs|lats,serr|RO|3|antiExt|Ajoelhe com a roda sob os ombros|Role à frente com o abdômen firme|Volte antes de a lombar ceder|Lombar afundar|Ir além do controle|lombar,ombro|c
escalador|Escalador (mountain climber)|climber|abs,hipf|delta,quad|BW|1|antiExt|Posição de flexão com o corpo firme|Leve um joelho em direção ao peito|Alterne as pernas mantendo o quadril baixo|Quadril subir|Mãos à frente dos ombros|punho|t
hollow|Hollow hold|hollow|abs|hipf|BW|2|antiExt|Deite e pressione a lombar no chão|Eleve ombros e pernas estendidas|Mantenha a posição respirando|Lombar perder o contato|Prender a respiração|lombar|t
`,
K: `
caminhada-esteira|Caminhada na esteira|walk|quad,calf|glmax,ham|TR|1|cardio|Comece devagar por alguns minutos|Mantenha postura ereta e passadas naturais|Reduza a velocidade antes de parar|Apoiar o peso nas barras|Olhar para os pés||t
caminhada-inclinada|Caminhada inclinada na esteira|walkIncline|glmax,calf|ham,quad|TR|1|cardio|Aumente a inclinação aos poucos|Dê passos completos com leve inclinação do corpo|Reduza a inclinação ao terminar|Segurar nas barras o tempo todo|Inclinação alta cedo demais|tornozelo|t
caminhada-livre|Caminhada ao ar livre|walkOut|quad,calf|glmax,ham|BW|1|cardio|Escolha trajeto seguro e calçado confortável|Ande em ritmo que acelere a respiração|Finalize com alguns minutos leves|Aumentar a distância de uma vez|Esquecer a hidratação||t
corrida-esteira|Corrida na esteira|run|quad,calf|glmax,ham|TR|2|cardio|Aqueça caminhando|Corra com passadas curtas e tronco levemente à frente|Desacelere até caminhar|Passada longa demais|Aumentar volume rápido|joelho,tornozelo,impacto|t
corrida-livre|Corrida ao ar livre|runOut|quad,calf|glmax,ham|BW|2|cardio|Aqueça caminhando ou trotando|Mantenha ritmo confortável e constante|Termine com caminhada leve|Começar forte demais|Ignorar dor persistente|joelho,tornozelo,impacto|t
bicicleta|Bicicleta ergométrica|bike|quad|glmax,calf|BK|1|cardio|Ajuste o selim para o joelho ficar levemente flexionado embaixo|Pedale com ritmo constante|Reduza a carga ao final|Selim baixo demais|Ombros tensos||t
eliptico|Elíptico|elliptical|quad,glmax|calf,mid|EP|1|cardio|Mantenha os pés inteiros nos pedais|Mova braços e pernas em ritmo contínuo|Desacelere aos poucos|Apoiar o peso nos braços|Subir na ponta dos pés||t
escada|Escada ergométrica|stairs|glmax,quad|calf,ham|ES|2|cardio|Comece em velocidade baixa|Apoie o pé inteiro e suba sem saltar|Reduza a velocidade antes de descer|Pendurar-se nas barras|Passos na ponta dos pés|joelho|t
remo|Remo ergômetro|rower|mid,quad|lats,glmax,bi|RM|2|cardio|Comece com joelhos flexionados e braços estendidos|Empurre com as pernas, depois incline o tronco e puxe|Volte estendendo braços, inclinando o tronco e flexionando os joelhos|Puxar antes de empurrar com as pernas|Arredondar a lombar|lombar|t
corda|Pular corda|jumpRope|calf|quad,fore|CO|2|cardio|Segure a corda com cotovelos próximos do corpo|Gire com os punhos e salte baixo|Aterrisse suave na ponta dos pés|Saltar alto demais|Girar com os ombros|tornozelo,joelho,impacto|t
polichinelo|Polichinelo|jumpingJack|calf,deltl|quad,add|BW|1|cardio|Em pé com pés juntos|Salte abrindo pernas e braços|Volte com aterrissagem suave|Aterrissar rígido|Perder o ritmo da respiração|joelho,tornozelo,impacto|t
burpee|Burpee|burpee|quad,chest|glmax,delta,abs|BW|3|cardio|Agache e apoie as mãos no chão|Leve os pés para trás até a prancha e volte|Salte com os braços para cima|Quadril cair na prancha|Aterrissar rígido|joelho,punho,impacto|t
`,
M: `
gato-vaca|Gato e vaca|catCow|low|abs|BW|1|mob|Em quatro apoios, mãos sob os ombros|Arredonde a coluna levando o queixo ao peito|Inverta devagar, abrindo o peito|Forçar o pescoço|Ir rápido|punho|t
along-flexor|Alongamento de flexores do quadril|hipFlexor|hipf|quad|BW|1|stretch|Ajoelhe com um pé à frente|Contraia o glúteo do lado de trás e avance o quadril|Segure e troque de lado|Arquear a lombar|Avançar demais o tronco|joelho|t
along-posterior|Alongamento de posterior sentado|hamStretch|ham|calf,low|BW|1|stretch|Sente com as pernas estendidas|Incline o tronco à frente a partir do quadril|Segure sem balançar|Arredondar para alcançar os pés|Travar os joelhos com força|lombar|t
along-figura-4|Alongamento figura 4|figure4|glmax|glmed|BW|1|stretch|Deite e cruze um tornozelo sobre o joelho oposto|Puxe a coxa de baixo em direção ao peito|Segure e troque de lado|Forçar o joelho|Tirar a cabeça do chão com tensão||t
borboleta|Borboleta|butterfly|add||BW|1|stretch|Sente com as solas dos pés unidas|Deixe os joelhos descerem com o tronco ereto|Segure respirando|Empurrar os joelhos com força|Curvar as costas||t
along-panturrilha|Alongamento de panturrilha na parede|calfWall|calf|sol|BW|1|stretch|Mãos na parede e uma perna atrás estendida|Avance o quadril com o calcanhar de trás no chão|Segure e troque|Tirar o calcanhar do chão|Girar o pé para fora||t
along-peitoral|Alongamento de peitoral no batente|pecWall|chest|delta|BW|1|stretch|Apoie o antebraço no batente com o cotovelo na altura do ombro|Gire o tronco para o lado oposto|Segure e troque|Cotovelo alto demais|Projetar o ombro à frente|ombro|t
postura-crianca|Postura da criança|childPose|low|lats|BW|1|stretch|Ajoelhe e sente sobre os calcanhares|Leve o tronco à frente com braços estendidos|Relaxe respirando devagar|Forçar os joelhos|Prender a respiração|joelho|t
cobra|Cobra|cobra|abs|low|BW|1|stretch|Deite de bruços com mãos ao lado do peito|Eleve o tronco com ajuda dos braços|Mantenha os ombros longe das orelhas|Empurrar além do conforto|Jogar a cabeça para trás|lombar,punho|t
rotacao-toracica|Rotação torácica em quatro apoios|thoracic|mid|obl|BW|1|mob|Em quatro apoios, uma mão ao lado da cabeça|Gire abrindo o cotovelo para o teto|Volte levando o cotovelo ao braço oposto|Girar a bacia|Apressar||t
melhor-alongamento|Alongamento global com rotação|worldGreatest|hipf,mid|ham,add|BW|2|mob|Dê um passo longo à frente e apoie as mãos|Gire o tronco levando um braço ao teto|Volte e troque de lado|Joelho de trás ceder|Girar só o pescoço|punho|t
mob-tornozelo|Mobilidade de tornozelo na parede|ankleWall|sol|tib|BW|1|mob|Ajoelhe com um pé à frente, perto da parede|Leve o joelho à frente mantendo o calcanhar no chão|Volte e repita|Calcanhar subir|Joelho cair para dentro||t
along-quadriceps|Alongamento de quadríceps em pé|quadStretch|quad|hipf|BW|1|stretch|Apoie-se e segure um dos tornozelos|Leve o calcanhar ao glúteo com joelhos próximos|Segure e troque|Arquear a lombar|Puxar o joelho para o lado|joelho|t
along-ombro|Alongamento de ombro cruzado|shoulderCross|deltp|mid|BW|1|stretch|Cruze um braço à frente do peito|Puxe suavemente com o outro braço|Segure e troque|Encolher o ombro|Puxar pelo cotovelo com força||t
along-triceps|Alongamento de tríceps|triStretch|tri|lats|BW|1|stretch|Leve uma mão atrás da cabeça|Com a outra, puxe suavemente o cotovelo|Segure e troque|Empurrar a cabeça à frente|Arquear a lombar|ombro|t
agachamento-profundo|Permanência em agachamento profundo|deepSquat|add,glmax|sol|BW|1|mob|Desça até um agachamento confortável, segurando em apoio se precisar|Mantenha os pés inteiros no chão|Respire e abra os joelhos suavemente|Forçar a amplitude|Calcanhares fora do chão|joelho|t
along-pescoco|Inclinação lateral de pescoço|neckTilt|trap||BW|1|stretch|Em pé ou sentado com os ombros relaxados|Incline a cabeça para um lado sem girar|Segure e troque|Puxar com força|Elevar o ombro|pescoco|t
`,
};

export interface Exercise {
  id: string; name: string; group: Group; fig: string; primary: string[]; secondary: string[]; equip: string[]; level: number; pattern: string;
  steps: string[]; errors: string[]; joints: string[]; kind: 'c' | 'i' | 't'; custom?: boolean; notes?: string;
}
const sp = (s: string) => (s ? s.split(',') : []);
export const EXERCISES: Exercise[] = Object.entries(RAW).flatMap(([g, txt]) => txt.trim().split('\n').map((l): Exercise => {
  const c = l.split('|');
  if (c.length !== 15 && c.length !== 14) throw new Error('Linha inválida: ' + l);
  const [id, name, fig, p, s, e, lv, pattern, s1, s2, s3, e1, e2, j, k] = c as string[];
  return { id: id!, name: name!, group: G[g]!, fig: fig!, primary: sp(p!), secondary: sp(s!), equip: sp(e!), level: Number(lv), pattern: pattern!, steps: [s1!, s2!, s3!], errors: [e1!, e2!], joints: sp(j ?? ''), kind: (k ?? 'i') as Exercise['kind'] };
}));
export const EX_BY_ID: Record<string, Exercise> = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));

export type TrainGoal = 'hipertrofia' | 'forca' | 'resistencia' | 'saude';
export const TRAIN_GOALS: Record<TrainGoal, string> = { hipertrofia: 'Hipertrofia', forca: 'Força', resistencia: 'Resistência muscular', saude: 'Saúde geral' };
/** Faixas de partida, resumindo as posições ACSM (2026) e Singer et al. (2024); não são prescrição individual. */
export function prescription(e: Exercise, goal: TrainGoal): { sets: string; reps: string; rest: number; unit: 'reps' | 's' | 'min'; def: { sets: number; min: number; max: number } } {
  if (e.pattern === 'cardio') return e.id === 'burpee' || e.id === 'polichinelo' || e.id === 'corda' ? { sets: '3–6', reps: '20–60 s', rest: 60, unit: 's', def: { sets: 4, min: 20, max: 60 } } : { sets: '1', reps: '10–40 min', rest: 0, unit: 'min', def: { sets: 1, min: 10, max: 40 } };
  if (e.pattern === 'stretch' || e.pattern === 'mob') return { sets: '2–3', reps: '15–30 s', rest: 15, unit: 's', def: { sets: 2, min: 15, max: 30 } };
  if (e.kind === 't') return { sets: '2–4', reps: '20–60 s', rest: 60, unit: 's', def: { sets: 3, min: 20, max: 60 } };
  const c = e.kind === 'c';
  if (goal === 'forca') return c ? { sets: '2–4', reps: '3–6', rest: 180, unit: 'reps', def: { sets: 3, min: 3, max: 6 } } : { sets: '2–3', reps: '6–10', rest: 120, unit: 'reps', def: { sets: 3, min: 6, max: 10 } };
  if (goal === 'resistencia') return { sets: '2–3', reps: '15–25', rest: 60, unit: 'reps', def: { sets: 3, min: 15, max: 25 } };
  if (goal === 'saude') return { sets: '1–3', reps: '8–12', rest: 90, unit: 'reps', def: { sets: 2, min: 8, max: 12 } };
  return c ? { sets: '2–4', reps: '6–12', rest: 120, unit: 'reps', def: { sets: 3, min: 6, max: 12 } } : { sets: '2–4', reps: '10–15', rest: 90, unit: 'reps', def: { sets: 3, min: 10, max: 15 } };
}
