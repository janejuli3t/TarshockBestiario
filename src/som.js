// Os sons do livro (gerados por scripts/gerar-sons.py).
//
// São duas famílias: a virada com calma e o folhear, curto e seco, para quando
// as páginas passam depressa (segurando a seta →, por exemplo). Qual toca
// depende do intervalo entre uma virada e a seguinte, não de um modo ligado à
// parte: quem folheia rápido ouve o livro sendo folheado.
//
// Cada família tem três variações e algumas cópias de cada uma, para que dois
// sons possam soar ao mesmo tempo em vez de um cortar o outro. O estado
// (ligado/silenciado) fica guardado no navegador.
const ARQUIVOS = import.meta.glob('./assets/som/*.mp3', { eager: true, import: 'default' })
const daFamilia = (prefixo) =>
  Object.entries(ARQUIVOS)
    .filter(([caminho]) => caminho.includes(`/${prefixo}-`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url)

const CHAVE = 'tarshock:som'
const VOLUME = 0.5
// viradas mais juntas do que isto são folhear, não virar página uma a uma
const INTERVALO_FOLHEAR = 300
// e nem o folhear dispara mais rápido do que isto, senão vira matraca
const INTERVALO_MINIMO = 55

const FAMILIAS = {
  virada: { urls: daFamilia('virar-pagina'), copias: 2 },
  folhear: { urls: daFamilia('folhear'), copias: 3 },
}

// localStorage pode estar bloqueado (aba privada, cookies desligados): nesses
// casos o som simplesmente começa ligado e não é lembrado.
const guardado = (() => {
  try {
    return window.localStorage.getItem(CHAVE)
  } catch {
    return null
  }
})()

let ligado = guardado !== 'silencio'
let bancos = null
let ultimoToque = -Infinity

// os arquivos só entram na memória no primeiro som, para não atrasar a
// abertura do livro
function preparar() {
  if (!bancos) {
    bancos = Object.fromEntries(
      Object.entries(FAMILIAS).map(([nome, { urls, copias }]) => [
        nome,
        {
          // vozes[variação][cópia]: a mesma variação pode soar sobreposta
          vozes: urls.map((url) =>
            Array.from({ length: copias }, () => {
              const audio = new Audio(url)
              audio.preload = 'auto'
              audio.volume = VOLUME
              return audio
            }),
          ),
          giro: urls.map(() => 0),
          ultima: -1,
        },
      ]),
    )
  }
  return bancos
}

function tocar(banco) {
  if (!banco.vozes.length) return
  // sorteia uma variação diferente da anterior
  let i = Math.floor(Math.random() * banco.vozes.length)
  if (banco.vozes.length > 1 && i === banco.ultima) i = (i + 1) % banco.vozes.length
  banco.ultima = i

  const copias = banco.vozes[i]
  const voz = copias[banco.giro[i]]
  banco.giro[i] = (banco.giro[i] + 1) % copias.length
  voz.currentTime = 0
  // o navegador barra som sem gesto do usuário (ex.: botão "voltar"): aí a
  // promessa falha e a virada acontece em silêncio, sem quebrar nada
  voz.play()?.catch(() => {})
}

export function somLigado() {
  return ligado
}

export function alternarSom() {
  ligado = !ligado
  try {
    window.localStorage.setItem(CHAVE, ligado ? 'ligado' : 'silencio')
  } catch {
    /* sem memória: vale só para esta visita */
  }
  if (ligado) {
    ultimoToque = -Infinity // o retorno audível é sempre a virada inteira
    tocarVirada()
  }
  return ligado
}

export function tocarVirada() {
  if (!ligado) return
  const agora = performance.now()
  const desdeOUltimo = agora - ultimoToque
  if (desdeOUltimo < INTERVALO_MINIMO) return
  ultimoToque = agora
  tocar(preparar()[desdeOUltimo < INTERVALO_FOLHEAR ? 'folhear' : 'virada'])
}
