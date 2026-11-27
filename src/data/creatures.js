// Registros do Arquivista — compêndio das bestas catalogadas de Tarshock.
// Cada entrada preserva a anotação original do Arquivista.

export const SIZES = ['Pequeno', 'Médio', 'Grande']
export const ENERGIES = ['Elementar', 'Umbra', 'Desconhecida']

// Tradução do grau de ameaça (1..5) para a designação do arquivo.
export const THREAT_WORDS = {
  1: 'Inquietante',
  2: 'Perigosa',
  3: 'Severa',
  4: 'Letal',
  5: 'Aniquilação',
}

export const creatures = [
  {
    id: 'crocman',
    name: 'Crocman',
    folio: 'Fólio I',
    epithet: 'O Rei das Águas Turvas',
    size: 'Grande',
    energy: 'Elementar',
    threat: 4,
    quote: 'Reza para que a água esteja parada. Se ela se mexer, já será tarde.',
    quoteSource: 'Ditado dos barqueiros do Pântano Mórbido',
    description:
      'Crocodilianos humanóides com cerca de 6,5 metros de comprimento incluindo a cauda. Extremamente ágil na água, extremamente forte na mordida e extremamente resistente nas escamas, essa besta é uma das mais temidas em qualquer pântano ou área alagada. Conseguem viver em água doce e salgada e usar ferramentas por conta de suas mãos eficazes em segurar. A maioria não usa armas, mas alguns podem carregar foices de guerra, machados de batalha, alabardas e outras armas grandes que encontrem ou roubem — ainda que não há registros de qualquer Crocman fabricando suas próprias armas. Carnívoros e insaciáveis, caçam para comer qualquer coisa que caiba em sua enorme boca.',
    behavior:
      'Caçador carnívoro e insaciável: devora tudo que lhe couber nas mandíbulas. Soberano absoluto da água — ágil na correnteza, brutal na mordida, quase impenetrável sob as escamas. Alguns empunham armas grandes que roubaram, embora jamais forjem as próprias.',
    habitat: 'Pântanos, áreas alagadas, lagos e estuários — em água doce e salgada.',
  },
  {
    id: 'escavador',
    name: 'Escavador',
    folio: 'Fólio II',
    epithet: 'A Legião do Subsolo',
    size: 'Médio',
    energy: 'Elementar',
    threat: 3,
    quote: 'Não são monstros. São piores: têm método, têm rainha e têm fome.',
    quoteSource: 'Margem de um relatório do Arquivista',
    description:
      'Considerados monstros por todos que já viram um — mas a verdade é que não são. São animais extremamente agressivos e territorialistas. Possuem seis patas que servem tanto de pés quanto de mãos, habilidosas o suficiente para manusear ferramentas. A cabeça assemelha-se à de uma formiga; apresentam coloração variada — vermelhos de diferentes tonalidades, pretos, esbranquiçados ou amarelados. O corpo é segmentado, revestido com exoesqueleto de queratina muito resistente. Apresentam cauda com ferrão semelhante ao de um escorpião, com capacidades tóxicas — o veneno não costuma ser letal isoladamente, mas em grandes quantidades pode causar necrose na região da picada, arritmia cardíaca e morte. São onívoros, muito organizados, vivem no subsolo em túneis. Colônias divididas em funções: caçador, guerreiro, operária, reprodutor e Rainha. Estão presentes no mundo todo.',
    behavior:
      'Agressivo e territorialista. Vive em colônias subterrâneas rigidamente organizadas em castas — caçador, guerreiro, operária, reprodutor e Rainha. Ataca em grupo com o ferrão; o veneno acumulado leva à necrose, arritmia e morte.',
    habitat: 'Túneis e galerias subterrâneas. Presente no mundo todo.',
  },
  {
    id: 'mortalia',
    name: 'Mortália',
    folio: 'Fólio III',
    epithet: 'A Cegueira que Ouve',
    size: 'Pequeno',
    energy: 'Elementar',
    threat: 3,
    quote: 'Não corras. Elas escutam teu coração muito antes de tu o sentires falhar.',
    quoteSource: 'Advertência dos caçadores das planícies',
    description:
      'Mamíferos voadores de 1 metro de comprimento, com grandes asas que chegam a medir o dobro do tamanho de seu torso e uma cauda que termina em um grande ferrão inoculador de veneno. Não possuem olhos — contam com audição e faro extremamente potentes, mantendo trajetória de voo seguro via ecolocalização e detectando cheiro de sangue a quilômetros de distância. Caçam em bando, inoculando veneno que dissolve a musculatura das presas (normalmente muito maiores, como bubalinos e bovinos), perseguindo-as até que o veneno as derrube, e então consumindo sua carne. Preferem o ato necrófago por segurança. Costumam evitar confronto com humanos, exceto em invasões de território com filhotes ou em situações de fome extrema.',
    behavior:
      'Caça em bando, guiada por ecolocalização e pelo cheiro de sangue a quilômetros. Inocula veneno que dissolve a musculatura e persegue a presa até cair. Prefere o necrofagismo por segurança; evita humanos, salvo ninho ameaçado ou fome extrema.',
    habitat: 'Habitat variado; evita zonas densamente habitadas.',
  },
  {
    id: 'afogado',
    name: 'Afogado',
    folio: 'Fólio IV',
    epithet: 'O Luto que Caminha',
    size: 'Médio',
    energy: 'Umbra',
    threat: 3,
    quote: 'O mar não devolve seus mortos. Ele os recruta.',
    quoteSource: 'Cântico fúnebre dos portos do norte',
    description:
      "Seres humanóides com características faciais de peixes e longos bigodes de bagre. Possuem brânquias no pescoço que permitem respirar debaixo d'água e pulmões subdesenvolvidos que permitem respirar fora d'água em climas mais úmidos. Dentes afiados e expostos, compridas garras nas mãos e pés, ventosas entre os dedos e coluna que se estende até uma cauda com nadadeira. Utilizam normalmente arpão e espada curva feita de materiais do fundo do mar — conchas e pedras — além de redes de pesca para imobilizar alvos. Afogados surgem quando o Umbra possui o cadáver de um homem que morreu afogado. Andam em bandos — a maioria dos naufrágios com vítimas letais deixam vários mortos. Puxam suas presas para o fundo da água e as afogam para consumir o terror pela carne fresca, extraindo mais Umbra no processo.",
    behavior:
      'Embosca em bandos surgidos de naufrágios. Imobiliza com redes, arpão e espada curva de conchas e pedra, arrasta a presa para o fundo e a afoga — consumindo o terror junto com a carne fresca e extraindo mais Umbra no processo.',
    habitat: "Corpos d'água, recifes e zonas de naufrágio.",
  },
  {
    id: 'darko',
    name: 'Darko',
    folio: 'Fólio V',
    epithet: 'O Hóspede Paciente',
    size: 'Médio',
    energy: 'Desconhecida',
    threat: 5,
    quote: 'Não abras o baú. Em Tarshock, o que dormiu por séculos, dormiu à tua espera.',
    quoteSource: 'Última linha de um diário sem dono',
    description:
      'Criaturas que surgem em ambientes arruinados e esquecidos, repletos de memórias e/ou seres mortos. Geralmente se formam e ficam adormecidos por semanas, meses, anos, décadas, séculos ou milênios esperando para serem despertados. Frequentemente se escondem em ambientes chamativos como baús e gavetas, utilizando sua habilidade de dobrar o próprio corpo para caber em espaços muito menores que seu tamanho real. Darkos não sentem fome, sono ou qualquer necessidade fisiológica — vivem unicamente para matar tudo que conseguem, embora às vezes preservem plantas intactas para atrair mais presas. Aproximadamente 3 metros de altura. Esguios, pele pegajosa e negra, braços e mãos extremamente compridos. Os longos dedos afiados servem como garras. Sua mordida necrotiza a carne. Seus olhos são apenas buracos vazios.',
    behavior:
      'Predador imóvel e paciente: dorme por eras dobrado dentro de baús e gavetas, à espera. Não sente fome, sono nem qualquer necessidade — mata por compulsão tudo que alcança. Por vezes preserva plantas intactas como isca. A mordida necrotiza a carne.',
    habitat: 'Ruínas e lugares esquecidos, sobretudo onde repousam mortos e memórias.',
  },
]

export function findCreature(id) {
  return creatures.find((c) => c.id === id)
}
