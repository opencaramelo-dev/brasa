import type { AuthorSocial, Lang, Poem } from '../types/quote';

interface LocalizedPoem {
  id: string;
  date: string;
  aiGenerated: boolean;
  author: Record<Lang, string>;
  authorSocial?: AuthorSocial;
  title: Record<Lang, string>;
  category: Record<Lang, string>;
  stanzas: Record<Lang, string[]>;
}

const DANIEL_LINKEDIN: AuthorSocial = {
  network: 'LinkedIn',
  handle: '@danieldneto',
  url: 'https://www.linkedin.com/in/danieldneto/',
};

const RAW_POEMS: LocalizedPoem[] = [
  {
    id: 'fragmento-daniel-neto',
    date: '2020-03-14',
    aiGenerated: false,
    author: {
      'pt-br': 'Daniel Douglas Melo Gomes Neto (Daniel Neto)',
      'en-us': 'Daniel Douglas Melo Gomes Neto (Daniel Neto)',
      es: 'Daniel Douglas Melo Gomes Neto (Daniel Neto)',
    },
    authorSocial: DANIEL_LINKEDIN,
    title: {
      'pt-br': 'Fragmento',
      'en-us': 'Fragment',
      es: 'Fragmento',
    },
    category: {
      'pt-br': 'Sabedoria',
      'en-us': 'Wisdom',
      es: 'Sabiduría',
    },
    stanzas: {
      'pt-br': [
        'O conhecimento é a arte do pensamento\nEle é como um fragmento\nPrecisa de todos os pedaços\nPara tê-lo cem por cento',
        'Ele está em nós desde o nascimento\nBasta estudarmos e compreendermos\nPara que esse fragmento se junte ao seu complemento\nE por fim, forme o conhecimento',
        'Mas essa tarefa não é fácil não\nPrecisa de muito esforço e dedicação\nPara que ele possa fluir\nE a nossa mente venha a se abrir',
        'Se dinheiro quer ganhar\nBasta estudar\nE o conhecimento isso irá lhe dar\nAlém de outras coisas que a vida possa nos proporcionar',
      ],
      'en-us': [
        'Knowledge is the art of thought\nIt is like a fragment\nIt needs every single piece\nTo hold it one hundred percent',
        'It lives within us from birth\nWe only need to study and understand\nSo that this fragment meets its complement\nAnd at last, forms true knowledge',
        'Yet this task is no easy feat\nIt takes deep effort and dedication\nSo that it may freely flow\nAnd our minds begin to open',
        'If wealth is what you wish to earn\nSimply study and learn\nAnd knowledge will bring you that\nAlong with everything else life can offer us',
      ],
      es: [
        'El conocimiento es el arte del pensamiento\nEs como un fragmento\nNecesita todas sus piezas\nPara tenerlo al cien por ciento',
        'Está en nosotros desde el nacimiento\nBasta estudiar y comprender\nPara que ese fragmento se una a su complemento\nY al fin forme el conocimiento',
        'Pero esta tarea no es nada fácil\nRequiere mucho esfuerzo y dedicación\nPara que pueda fluir\nY nuestra mente llegue a abrirse',
        'Si dinero quieres ganar\nBasta estudiar\nY el conocimiento te lo dará\nAdemás de todo lo demás que la vida nos puede brindar',
      ],
    },
  },
  {
    id: 'o-sol-daniel-neto',
    date: '2020-03-14',
    aiGenerated: false,
    author: {
      'pt-br': 'Daniel Douglas Melo Gomes Neto (Daniel Neto)',
      'en-us': 'Daniel Douglas Melo Gomes Neto (Daniel Neto)',
      es: 'Daniel Douglas Melo Gomes Neto (Daniel Neto)',
    },
    authorSocial: DANIEL_LINKEDIN,
    title: {
      'pt-br': 'O Sol',
      'en-us': 'The Sun',
      es: 'El Sol',
    },
    category: {
      'pt-br': 'Inspiração',
      'en-us': 'Inspiration',
      es: 'Inspiración',
    },
    stanzas: {
      'pt-br': [
        'O sol é reluzente e incandescente\nQueima como uma estrela cadente\nIlumina o nosso dia de forma eficiente\nMas ao se esvair no continente\nDeixa uma tristeza aparente',
        'No fim do dia ele vai descansar\nE no início da manhã volta a reinar\nSempre alegrando o mundo com seu olhar\nImpedindo que a noite possa nos atacar',
        'Ele é grande e potente\nE nós somos pequenos e impotentes\nEle com seus raios nos protege\nDos males que o universo oferece',
        'Ele gira em torno de todos\nE oferece o seu consolo\nPara que possamos sobreviver\nE uma grande população estabelecer',
      ],
      'en-us': [
        'The sun is radiant and incandescent\nBurning bright like a falling star\nLighting up our day with quiet grace\nYet as it fades across the land\nIt leaves a gentle sadness in its wake',
        'At day’s end it goes to rest\nAnd at early dawn returns to reign\nAlways brightening the world with its gaze\nKeeping the night from overtaking us',
        'It is vast and powerful\nWhile we are small and fragile\nWith its rays it shields us\nFrom the harms the universe can hold',
        'It watches over all of us\nAnd offers us its warmth and comfort\nSo that we may endure\nAnd build a thriving humanity together',
      ],
      es: [
        'El sol es reluciente e incandescente\nArde como una estrella fugaz\nIlumina nuestro día con claridad\nPero al desvanecerse en el horizonte\nDeja una tristeza aparente',
        'Al final del día se va a descansar\nY al comienzo de la mañana vuelve a reinar\nAlegrando siempre al mundo con su mirada\nImpidiendo que la noche nos alcance',
        'Es grande y potente\nY nosotros pequeños e impotentes\nCon sus rayos nos protege\nDe los males que el universo ofrece',
        'Vela alrededor de todos\nY ofrece su consuelo\nPara que podamos sobrevivir\nY una gran humanidad establecer',
      ],
    },
  },
  {
    id: 'brasa-quieta-ia',
    date: '2026-04-01',
    aiGenerated: true,
    author: {
      'pt-br': 'Equipe OpenCaramelo',
      'en-us': 'OpenCaramelo Team',
      es: 'Equipo OpenCaramelo',
    },
    title: {
      'pt-br': 'Brasa Quieta',
      'en-us': 'Quiet Ember',
      es: 'Brasa Quieta',
    },
    category: {
      'pt-br': 'Coragem',
      'en-us': 'Courage',
      es: 'Coraje',
    },
    stanzas: {
      'pt-br': [
        'Nem todo fogo precisa fazer barulho\nPara provar que está aceso.\nÀs vezes basta uma brasa quieta\nGuardada no peito, sem alarde.',
        'Quando o vento esfria a manhã\nE o caminho parece comprido,\nÉ esse pequeno ponto de calor\nQue lembra você de continuar.',
        'Não apague o que já acendeu em ti:\nUma única faísca verdadeira\nBasta para iluminar a mesa inteira.',
      ],
      'en-us': [
        'Not every fire needs to roar\nTo prove it is still alive.\nSometimes a quiet ember is enough,\nKept warm inside without a sound.',
        'When the wind chills the morning\nAnd the road stretches long,\nIt is that small point of warmth\nThat reminds you to keep going.',
        'Do not put out what already glows in you:\nA single honest spark\nIs enough to light the whole room.',
      ],
      es: [
        'No todo fuego necesita hacer ruido\nPara demostrar que sigue encendido.\nA veces basta una brasa quieta,\nGuardada en el pecho sin alarde.',
        'Cuando el viento enfría la mañana\nY el camino parece largo,\nEs ese pequeño punto de calor\nEl que te recuerda seguir adelante.',
        'No apagues lo que ya brilla en ti:\nUna sola chispa verdadera\nBasta para iluminar toda la mesa.',
      ],
    },
  },
  {
    id: 'pagina-da-manha-ia',
    date: '2026-04-12',
    aiGenerated: true,
    author: {
      'pt-br': 'Equipe OpenCaramelo',
      'en-us': 'OpenCaramelo Team',
      es: 'Equipo OpenCaramelo',
    },
    title: {
      'pt-br': 'Página da Manhã',
      'en-us': 'Morning Page',
      es: 'Página de la Mañana',
    },
    category: {
      'pt-br': 'Recomeço',
      'en-us': 'Fresh Start',
      es: 'Recomienzo',
    },
    stanzas: {
      'pt-br': [
        'Antes das telas, antes da pressa,\nO dia chega inteiro e sem rascunho.\nNão cobra ontem, não exige pressa,\nSó oferece o tempo de um novo punho.',
        'Se ontem pesou mais do que devia,\nDeixe a poeira repousar no chão.\nHoje ainda cabe gentileza,\nAinda cabe calma, ainda cabe ação.',
      ],
      'en-us': [
        'Before the screens, before the rush,\nThe day arrives whole and unedited.\nIt asks nothing of yesterday,\nOnly offering a fresh hand to begin.',
        'If yesterday weighed more than it should,\nLet the dust settle on the floor.\nToday still has room for kindness,\nStill room for calm, still room to act.',
      ],
      es: [
        'Antes de las pantallas, antes de la prisa,\nEl día llega entero y sin borrador.\nNo cobra el ayer, no exige apuro,\nSolo ofrece un pulso nuevo para empezar.',
        'Si ayer pesó más de lo debido,\nDeja que el polvo descanse en el suelo.\nHoy todavía cabe la amabilidad,\nTodavía cabe la calma, todavía cabe la acción.',
      ],
    },
  },
  {
    id: 'antes-do-ruido-ia',
    date: '2026-04-20',
    aiGenerated: true,
    author: {
      'pt-br': 'Equipe OpenCaramelo',
      'en-us': 'OpenCaramelo Team',
      es: 'Equipo OpenCaramelo',
    },
    title: {
      'pt-br': 'Antes do Ruído',
      'en-us': 'Before the Noise',
      es: 'Antes del Ruido',
    },
    category: {
      'pt-br': 'Clareza',
      'en-us': 'Clarity',
      es: 'Claridad',
    },
    stanzas: {
      'pt-br': [
        'O mundo corre, grita e aponta\nMil caminhos para o mesmo instante.\nMas a clareza não vence no grito —\nEla chega quando o passo acalma.',
        'Respire fundo por cinco segundos,\nEscolha o que realmente importa hoje.\nO essencial raramente tem pressa;\nEle espera que você escute.',
      ],
      'en-us': [
        'The world races, shouts, and points\nA thousand ways at the same moment.\nYet clarity never wins by shouting —\nIt arrives when your pace slows down.',
        'Take five quiet seconds to breathe,\nChoose what truly matters today.\nWhat is essential is rarely in a hurry;\nIt simply waits for you to listen.',
      ],
      es: [
        'El mundo corre, grita y señala\nMil caminos para el mismo instante.\nPero la claridad no gana a gritos —\nLlega cuando el paso se serena.',
        'Respira hondo cinco segundos,\nElige lo que realmente importa hoy.\nLo esencial rara vez tiene prisa;\nSolo espera a que escuches.',
      ],
    },
  },
  {
    id: 'passo-constante-ia',
    date: '2026-04-28',
    aiGenerated: true,
    author: {
      'pt-br': 'Equipe OpenCaramelo',
      'en-us': 'OpenCaramelo Team',
      es: 'Equipo OpenCaramelo',
    },
    title: {
      'pt-br': 'Passo Constante',
      'en-us': 'Steady Step',
      es: 'Paso Constante',
    },
    category: {
      'pt-br': 'Disciplina',
      'en-us': 'Discipline',
      es: 'Disciplina',
    },
    stanzas: {
      'pt-br': [
        'A árvore não cresce num só dia,\nNem o rio esculpe a pedra com pressa.\nÉ a água mansa, que volta sempre,\nQue desenha o mapa que atravessa.',
        'Faça o pouco de hoje com inteiro cuidado,\nSem precisar de plateia ou perfeição.\nQuem honra o passo pequeno de agora\nAcorda amanhã em outro chão.',
      ],
      'en-us': [
        'No tree grows tall in a single day,\nNor does a river carve stone in a rush.\nIt is gentle water, returning every day,\nThat shapes the valley it crosses.',
        'Do today’s small part with full care,\nNeeding neither applause nor perfection.\nWhoever honors the small step right now\nWakes up tomorrow on higher ground.',
      ],
      es: [
        'El árbol no crece en un solo día,\nNi el río talla la piedra con prisa.\nEs el agua mansa, que vuelve siempre,\nLa que dibuja el valle que atraviesa.',
        'Haz lo poco de hoy con pleno cuidado,\nSin necesitar aplausos ni perfección.\nQuien honra el paso pequeño de ahora\nDespierta mañana en otro suelo.',
      ],
    },
  },
];

export function getPoems(lang: Lang): Poem[] {
  return RAW_POEMS.map((p) => ({
    id: p.id,
    title: p.title[lang],
    author: p.author[lang],
    authorSocial: p.authorSocial,
    date: p.date,
    category: p.category[lang],
    aiGenerated: p.aiGenerated,
    stanzas: p.stanzas[lang],
  }));
}
