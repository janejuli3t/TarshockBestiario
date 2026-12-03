// Bestiário de Tarshock — as criaturas do livro, na ordem em que aparecem.
//
// A ORDEM NÃO É ARBITRÁRIA: vai das criaturas mais comuns às mais formidáveis.
// Quem folheia o livro do começo ao fim encontra primeiro o que já conhece — o
// lobo, o urso, bichos de que todo mundo ouviu falar — e só depois o que não
// tem explicação. Assim o leitor não topa com a pior coisa do livro na segunda
// página e fecha o volume ali.
//
// O critério é o da própria taxonomia do bestiário, nas duas listas logo abaixo:
// primeiro a natureza vital (Natural, depois Umbra, e a Desconhecida por último,
// porque o que não se sabe classificar é o que mais assusta), e dentro de cada
// natureza, do mais corriqueiro ao mais temido. Daí a ordem atual:
//
//   Natural       Lobo · Urso · Mortália · Escavador · Crocman
//   Umbra         Afogado · Colgado · O Rei dos Ratos
//   Desconhecida  Darko
//
// Criatura nova entra no lugar que lhe cabe nessa escalada, não no fim da lista.
// Mexer na ordem muda o número das páginas (ver paginaDe em App.jsx), mas não
// quebra link nenhum: o endereço de cada criatura é o `id` dela, não a página.
//
// Para adicionar uma criatura, copie um bloco { ... } e preencha os campos.
// O `id` deve ser igual ao nome da prancha em src/assets/creatures/<id>.webp
// (gerada por scripts/gerar-pranchas.py). Sem prancha, a página mostra o
// espaço da gravura vazio.
//
// Campos obrigatórios: id, name, epithet, size, energy, quote, quoteSource,
// description, behavior, habitat.
//
// Campos opcionais, e é deles que vem a variação entre um verbete e outro —
// sem eles o livro lê-se como um formulário preenchido nove vezes:
//
//   anotacoes  — o que leitores anteriores escreveram na margem. Cada uma é
//                { texto, mao }, e a `mao` escolhe a tinta: 'azul' (o padrão)
//                ou 'sepia'. São duas pessoas diferentes, e nem toda criatura
//                tem anotação: as que não têm ficaram intactas, e é o contraste
//                entre umas e outras que faz as anotadas valerem alguma coisa.
//   correcao   — { trecho, por }: o leitor riscou esse trecho exato da
//                descrição e escreveu a correção ao lado. O `trecho` tem que
//                existir letra por letra no texto, senão nada é riscado.
//
// Sobre os dois blocos de prosa: a `description` é o verbete, o que a criatura
// é. O `behavior` é outra pergunta — como ela age, o que se vê antes, o que
// funciona contra ela e o que não funciona. Os dois existiam dizendo a mesma
// coisa com outras palavras, e isso cansava o leitor na segunda criatura.

export const SIZES = ['Pequeno', 'Médio', 'Grande']
export const ENERGIES = ['Natural', 'Umbra', 'Dourada', 'Desconhecida']

export const creatures = [
  {
    id: 'lobos',
    name: 'Lobo',
    epithet: 'A Matilha Paciente',
    size: 'Médio',
    energy: 'Natural',
    quote: 'Um lobo foge de ti. Sete lobos esperam que tu te canses.',
    quoteSource: 'Passagem no diário de um homem de sobrenome "Grimory"',
    description:
      'Animais de 40 a 60 quilos e pouco mais de um metro até a cernelha. Menores do que a fama lhes concede. Vivem em matilhas de cinco a doze indivíduos, com hierarquia estável e território demarcado. Não são caçadores de emboscada nem de força bruta: são caçadores de desgaste. Escolhem o animal mais lento do rebanho, seguem-no por horas, revezam-se na perseguição e atacam quando a presa já não tem fôlego para se defender. A mordida é feita para prender e rasgar, e raramente um lobo sozinho dá o golpe que mata; o que mata é a soma deles.',
    behavior:
      'Desconfiam do homem e o evitam enquanto houver caça e espaço, e ataque a pessoa sadia e armada é raro ao ponto de virar história de taverna. O risco começa quando o inverno se estica: a matilha desce, mede o rebanho por duas ou três noites sem tocar em nada, e é nessa medição que se decide tudo. Cão de guarda e fogo aceso costumam bastar para que decidam contra. Quem não tem nenhum dos dois, e viaja sozinho e a pé, está no caso em que ela decide a favor. Enfrentar um lobo é fácil; o erro é acreditar que se está enfrentando um só, e eles não precisam vencer o primeiro confronto, só que ele demore.',
    habitat: 'Florestas, estepes e montanhas de clima frio; aproximam-se das aldeias e dos rebanhos quando a caça escasseia.',
    anotacoes: [
      { texto: 'Eles tem medo do fogo, traga uma tocha.', mao: 'sepia' },
    ],
  },
  {
    id: 'ursos',
    name: 'Urso',
    epithet: 'O Peso da Floresta',
    size: 'Médio',
    energy: 'Natural',
    quote: 'Não é demônio, nem praga, nem maldição. É só um animal, e é assim que você morreu.',
    quoteSource: 'Nota de um caçador experiente, à margem',
    description:
      'Não há nada de sobrenatural num urso, e é precisamente aí que mora o engano. São animais de 2 a 2,5 metros quando se erguem sobre as patas traseiras e de 250 a 400 quilos nos machos adultos. Onívoros e solitários, só caçam quando lhes convém. Têm olfato excelente, visão medíocre e uma velocidade que o porte não denuncia: em terreno curto, correm mais do que qualquer homem, subida inclusive. A força está nos ombros e nas garras, não nos dentes. Um singular golpe de pata quebra costelas e arranca couro cabeludo, e não é raro que mate pelo choque antes de matar pelo ferimento.',
    behavior:
      'Evita o homem e quase sempre se retira quando sente o cheiro de um a tempo. Praticamente todo ataque registrado nasce de três situações: o animal foi surpreendido de perto, a fêmea estava com filhotes, ou alguém se aproximou de uma carcaça que ele já considerava sua. Erguer-se nas patas traseiras é curiosidade, não ameaça; o avanço curto e abortado é aviso. Quem lê os avisos costuma voltar para casa. Um urso não é páreo para uma lança bem apoiada nem para um grupo armado e sereno, mas nenhum caçador que o subestimou sozinho, à distância curta, viveu o bastante para corrigir o erro.',
    habitat: 'Florestas fechadas, encostas de montanha e regiões frias; descem aos campos e aos lixos das aldeias no fim do outono.',
  },
  {
    id: 'mortalia',
    name: 'Mortália',
    epithet: 'A Cegueira que Ouve',
    size: 'Pequeno',
    energy: 'Natural',
    quote: 'Não corras. Elas escutam teu coração muito antes de tu o sentires falhar.',
    quoteSource: 'Advertência dos caçadores das planícies',
    description:
      'Mamíferos voadores de 1 metro de comprimento, com grandes asas que chegam a medir o dobro do tamanho de seu torso e uma cauda que termina em um grande ferrão inoculador de veneno. Não possuem olhos, contam com audição e faro extremamente potentes, mantendo trajetória de voo seguro via ecolocalização e detectando cheiro de sangue a quilômetros de distância. Caçam em bando, inoculando veneno que dissolve a musculatura das presas (normalmente muito maiores, como bubalinos e bovinos), perseguindo-as até que o veneno as derrube, e então consumindo sua carne. Preferem o ato necrófago por segurança. Costumam evitar confronto com humanos, exceto em invasões de território com filhotes ou em situações de fome extrema.',
    behavior:
      'Não derruba: marca. Uma encosta, ferroa uma vez e afasta-se, e o bando acompanha o animal de longe pelos dias seguintes, pela respiração, sem tocá-lo outra vez. Come quando o veneno termina o serviço. É por isso que o rastro de um bando é feito de carcaças que ninguém viu cair, espalhadas por léguas e por dias, e por isso também que o pastor só descobre a perda na terceira manhã. Como se guiam pelo som, quem fica imóvel e calado deixa de existir para elas; quem corre entrega a cadência do próprio sangue. O cavalo é que não aprende isso, e é quase sempre o cavalo que as traz.',
    habitat: 'Habitat variado; evita zonas densamente habitadas.',
    anotacoes: [
      { texto: 'Quatro horas escondido deitado no capim. Passaram por cima de mim duas vezes. Isso funciona.', mao: 'azul' },
    ],
  },
  {
    id: 'escavador',
    name: 'Escavador',
    epithet: 'A Legião do Subsolo',
    size: 'Médio',
    energy: 'Natural',
    quote: 'Não são monstros. Mas continuam bestas formidáveis: com organização, uma rainha e insaciedade.',
    quoteSource: 'Anotação à margem, em outra letra',
    description:
      'Considerados monstros por todos que já viram um, mas a verdade é que não são. São animais extremamente agressivos e territorialistas. Possuem seis patas que servem tanto de pés quanto de mãos, habilidosas o suficiente para manusear ferramentas, e erguem-se sobre as traseiras quando precisam das dianteiras. A cabeça assemelha-se à de uma formiga; apresentam coloração variada: vermelhos de diferentes tonalidades, pretos, esbranquiçados ou amarelados. O corpo é segmentado, revestido com exoesqueleto de queratina muito resistente. Apresentam cauda com ferrão semelhante ao de um escorpião, com capacidades tóxicas. O veneno não costuma ser letal isoladamente, mas em grandes quantidades pode causar necrose na região da picada, arritmia cardíaca e morte. São onívoros, muito organizados, vivem no subsolo em túneis. Colônias divididas em funções: caçador, guerreiro, operária, reprodutor e Rainha. Estão presentes no mundo todo.',
    correcao: { trecho: 'Estão presentes no mundo todo.', por: 'No gelo, não.' },
    behavior:
      'Um Escavador sozinho é aviso de que há oitenta por perto. Pela casta se mede a distância até o ninho: o caçador anda baixo, nas seis patas, e cobre léguas; o guerreiro ergue-se nas traseiras, e guerreiro à vista significa que já se passou da linha. Essa linha existe e é fixa. Não perseguem além dela, não a atravessam por fome nem por raiva, e quem a conhece vive a vida inteira sobre os túneis deles sem ser tocado. O ferrão não é arma de caça, é de defesa da colônia, e por isso vem em série: uma picada arde, cinco adoecem um homem, e é a vigésima que mata. Carregam os mortos para dentro, inclusive os próprios.',
    habitat: 'Túneis e galerias subterrâneas. Presente no mundo todo.',
    anotacoes: [
      { texto: 'Vi um sob duas patas, a dois palmos do meu rosto. Tem certeza de que não são monstros?!.', mao: 'azul' },
    ],
  },
  {
    id: 'crocman',
    name: 'Crocman',
    epithet: 'O Rei das Águas Turvas',
    size: 'Grande',
    energy: 'Natural',
    quote: 'Reza para que a água esteja parada. Se ela se mexer, já será tarde.',
    quoteSource: 'Ditado dos barqueiros do Pântano de Tully',
    description:
      'Crocodilianos humanóides com cerca de 6,5 metros de comprimento incluindo a cauda. Extremamente ágil na água, extremamente forte na mordida e extremamente resistente nas escamas, essa besta é uma das mais temidas em qualquer pântano ou área alagada. Conseguem viver em água doce e salgada e usar ferramentas por conta de suas mãos eficazes em segurar. A maioria não usa armas, mas alguns podem carregar foices de guerra, machados de batalha, alabardas e outras armas grandes que encontrem ou roubem, ainda que não haja registro de qualquer Crocman fabricando as próprias armas. Carnívoros e insaciáveis, caçam para comer qualquer coisa que caiba em sua enorme boca.',
    correcao: { trecho: 'cerca de 6,5 metros de comprimento incluindo a cauda', por: 'o de Tully tinha nove' },
    behavior:
      'Espera. Escolhe um ponto de travessia e volta a ele por semanas, até saber a hora em que o gado desce para beber e a hora em que o barqueiro passa. Não investe de longe: aproxima-se submerso, sem levantar esteira, e só rompe a água à distância de um braço. O que fecha a mordida não é a força de abrir a boca, é a de fechá-la, e a presa segue para o fundo e gira até parar de se debater. Fora da água o fôlego é curto, e quem corre em linha reta, subindo, costuma chegar. Dentro dela não há para onde correr — e um casco de madeira não conta como fora dela.',
    habitat: 'Pântanos, áreas alagadas, lagos e estuários em água doce e salgada.',
  },
  {
    id: 'afogado',
    name: 'Afogado',
    epithet: 'O Luto que Caminha',
    size: 'Médio',
    energy: 'Umbra',
    quote: 'O mar não devolve seus mortos. Ele os recruta.',
    quoteSource: 'Cântico fúnebre dos portos do norte',
    description:
      "Seres humanóides com características faciais de peixes e longos bigodes de bagre. Possuem brânquias no pescoço que permitem respirar debaixo d'água e pulmões subdesenvolvidos que permitem respirar fora d'água em climas mais úmidos. Dentes afiados e expostos, compridas garras nas mãos e pés, ventosas entre os dedos e coluna que se estende até uma cauda com nadadeira. Utilizam normalmente arpão e espada curva feita de materiais do fundo do mar, sendo elas conchas e pedras, além de redes de pesca para imobilizar alvos. Afogados surgem quando o Umbra possui o cadáver de um homem que morreu afogado. Andam em bandos, a maioria dos naufrágios com vítimas letais deixam vários mortos. Puxam suas presas para o fundo da água e as afogam para consumir o terror pela carne fresca, extraindo mais Umbra no processo.",
    behavior:
      'Trabalha a água rasa, onde a presa já não tem pé e ainda acredita que tem. Vêm por baixo e em semicírculo, e a rede vem antes de tudo: o bando prefere o alvo preso e desperto, porque o que colhe primeiro é o medo, e quem morre de susto rende pouco. Não se afastam do casco que os deixou — o naufrágio é a casa, o estaleiro e o paiol, e dali saem os arpões, as lâminas de concha e as redes, todas armas de pescador. Nadar para longe nunca salvou ninguém, porque não há como nadar mais do que eles; sair da água, sim, e os portos do norte constroem os cais altos por causa disso.',
    habitat: "Corpos d'água, recifes e zonas de naufrágio.",
  },
  {
    id: 'colgado',
    name: 'Colgado',
    epithet: 'A Corda que Não Solta',
    size: 'Médio',
    energy: 'Umbra',
    quote: 'Só permanece morto o homem que as memórias já não alcançam.',
    quoteSource: 'Inscrição a faca numa estaca do Forte da Morte',
    description:
      'Criatura fonte de Umbra advinda do suicídio. Corpos daqueles que ceifaram a própria vida, mas descobriram da pior forma que o cinismo daquilo que rege a mente e as memórias pode prender ao mundo dos vivos até aqueles que já se foram há muito tempo, pois apenas permanece morto o homem que as memórias já não alcançam. O Colgado alimenta-se da carne dos atormentados e dos deprimidos. É uma monstruosidade que age lentamente: assombra suas vítimas até um ponto de ruptura mental, e é nesse momento que ataca para se alimentar. Ainda assim, caso encurralado, lutará sem covardia. O antigo Forte da Morte pendurava cabeças de Colgados em estacas durante os tempos de baixa moral, para lembrar aos homens que o suicídio podia não acabar com o sofrimento de soldado nenhum.',
    behavior:
      'Escolhe pela dor, não pela carne: atravessa uma casa cheia para voltar à que tem um doente, um devedor ou uma viúva recente. O que faz nas semanas seguintes não é assustar, é afinar — uma corda que amanhece noutro prego, um peso na viga em noite sem vento, um nome dito na voz de quem já morreu. Avança só quando a vítima parou de procurar ajuda, e é esse o ponto que ele espera, não a hora nem o lugar. Companhia constante é o que mais o atrapalha, e quem não dorme sozinho raramente chega ao fim da conta. Encurralado, larga a paciência inteira de uma vez e luta sem covardia.',
    habitat: 'Onde haja desespero demorado: fortes sitiados, aldeias em luto, casas de doentes e de dívidas.',
    anotacoes: [
      { texto: 'A casa próxima ao moinho tinha gente todas as noites. Ainda assim, ele...', mao: 'azul' },
    ],
  },
  {
    id: 'rei-dos-ratos',
    name: 'O Rei dos Ratos',
    epithet: 'O Coro de Cadáveres',
    size: 'Grande',
    energy: 'Umbra',
    quote: 'Conta as cabeças. Depois conta os braços. Não hás de chegar ao fim de nenhuma das contas.',
    quoteSource: 'Relato de um sobrevivente do Forte da Morte',
    description:
      'Monstruosidade rara, criada quando diversos cadáveres são entrelaçados ou presos uns aos outros e reanimados pelo Umbra, que modifica os corpos e os prende em um único ser abominável, formado por diversas cabeças, braços e pernas esticados e deformados muitas vezes apresentando chifres de ossos ao redor do corpo. O próprio demônio dos homens do forte, o Ceifador, era um Rei dos Ratos, porém com um nível divino de Umbra armazenado.',
    behavior:
      'Nunca dorme inteiro. Há sempre uma cabeça acordada, e é por isso que ninguém chega perto de um pelas costas. Anda mal e devagar, porque as pernas que o carregam não foram feitas para o mesmo corpo — mas num corredor estreito isso deixa de ser defeito, já que o que não cabe ao lado dele tem que passar por ele. Cresce com o que mata: corpo que fique caído por perto aparece costurado ao resto em poucos dias, e um Rei velho é um registro de tudo que falhou em fugir daquele lugar. Não há cabeça que o mate, porque nenhuma delas manda. Todas continuam falando.',
    habitat: 'Criptas, valas comuns, masmorras e todo lugar onde os mortos foram amontoados sem conta nem nome.',
    anotacoes: [
      { texto: 'Contei onze cabeças. O sargento contou treze. Ambos estavam corretos.', mao: 'sepia' },
    ],
  },
  {
    id: 'darko',
    name: 'Darko',
    epithet: 'O Hóspede Paciente',
    size: 'Grande',
    energy: 'Desconhecida',
    quote: 'Não abras o baú. Em Tarshock, o que dormiu por séculos, dormiu à tua espera.',
    quoteSource: 'Última linha de um diário sem dono',
    description:
      'Criaturas que surgem em ambientes arruinados e esquecidos, repletos de memórias e/ou seres mortos. Geralmente se formam e ficam adormecidos por semanas, meses, anos, décadas, séculos ou milênios esperando para serem despertados. Frequentemente se escondem em ambientes chamativos como baús e gavetas, utilizando sua habilidade de dobrar o próprio corpo para caber em espaços muito menores que seu tamanho real. Darkos não sentem fome, sono ou qualquer necessidade fisiológica. Eles vivem unicamente para matar tudo que conseguem, embora às vezes preservem plantas intactas para atrair mais presas. Aproximadamente 3 metros de altura. Esguios, pele pegajosa e negra, braços e mãos extremamente compridos. Os longos dedos afiados servem como garras. Sua mordida necrotiza a carne. Seus olhos são apenas buracos vazios.',
    behavior:
      'Não procura ninguém: arruma o lugar e espera que alguém venha, e espera melhor do que qualquer coisa viva, porque não há fome que o apresse nem sono que o distraia. O cômodo ocupado denuncia-se pelo avesso do que se espera numa ruína — nenhum rato, nenhum ninho, nenhuma teia, e no meio de cinquenta anos de poeira uma planta viva e tratada. O ataque dura o tempo de levantar uma tampa. Depois não arrasta o corpo, não o come e não sai dali: dobra-se de volta ao lugar, fecha a tampa, e em uma semana o cômodo está arrumado de novo. Alguns foram achados assim três gerações depois, em casas que já haviam mudado de dono duas vezes.',
    habitat: 'Ruínas e lugares esquecidos, sobretudo onde repousam mortos e memórias.',
    anotacoes: [
      { texto: 'Vi um em Bartrã. Não abri.', mao: 'azul' },
      { texto: 'Nenhum rato, nenhum inseto, nem mesmo teias de aranha. Num casebre vazio há pelo menos vinte anos. Foi o que me fez sair.', mao: 'sepia' },
    ],
  },
]

export function findCreature(id) {
  return creatures.find((c) => c.id === id)
}
