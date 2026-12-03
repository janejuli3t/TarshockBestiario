// A ilustração de cada criatura, "impressa" no papel.
// As pranchas são geradas por scripts/gerar-pranchas.py em src/assets/creatures/<id>.webp,
// todas quadradas e com a tinta ocupando a mesma fração do quadrado. É o que
// permite ao CSS dar a todas a mesma caixa e mandá-las preenchê-la: o tamanho na
// página sai da tela do leitor, não da resolução nem do formato do arquivo.
const modulos = import.meta.glob('../assets/creatures/*.webp', { eager: true, import: 'default' })
const PRANCHAS = Object.fromEntries(
  Object.entries(modulos).map(([caminho, url]) => [caminho.slice(caminho.lastIndexOf('/') + 1, -'.webp'.length), url]),
)

// Quanto a prancha sai do esquadro, entre meio grau e um grau, para um lado ou
// para o outro. Sai do nome da criatura, então é sempre a mesma em cada página
// (o livro não "muda" de uma visita para a outra) e é diferente de uma criatura
// para a outra. É pouco de propósito: o suficiente para o olho não achar uma
// linha reta paralela à margem, que é o que faz uma ilustração parecer colada.
function inclinacaoDe(id) {
  let soma = 0
  for (const letra of id) soma = (soma * 31 + letra.charCodeAt(0)) >>> 0
  const grau = 0.45 + (soma % 7) * 0.09
  return `${soma & 8 ? -grau : grau}deg`
}

export default function Gravura({ id, nome, className = '' }) {
  const src = PRANCHAS[id]

  return (
    <div className={`gravura-area ${className}`}>
      <div className="gravura-encaixe">
        {src ? (
          <img
            className="gravura"
            style={{ '--inclinacao': inclinacaoDe(id) }}
            src={src}
            alt={`Ilustração: ${nome}`}
            decoding="async"
            draggable={false}
          />
        ) : (
          <p className="gravura flex items-center p-6 text-center text-base italic text-ink-soft">
            A gravura desta página foi arrancada. Restam só as marcas da cola.
          </p>
        )}
      </div>
    </div>
  )
}
