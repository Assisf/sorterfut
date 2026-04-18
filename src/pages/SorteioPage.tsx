import { useState } from 'react'
import type { Jogador, ResultadoSorteio } from '../types'
import { sortear } from '../lib/sorteio'
import { SelecaoJogadores } from '../components/sorteio/SelecaoJogadores'
import { ResultadoSorteioView } from '../components/sorteio/ResultadoSorteio'

interface Props {
  grupoNome: string
  jogadores: Jogador[]
  onVoltar: () => void
}

export function SorteioPage({ grupoNome, jogadores, onVoltar }: Props) {
  const [resultado, setResultado] = useState<ResultadoSorteio | null>(null)
  const [ultimosSelecionados, setUltimosSelecionados] = useState<Jogador[]>([])
  const [ultimoNumTimes, setUltimoNumTimes] = useState(2)

  function handleSortear(selecionados: Jogador[], numTimes: number) {
    setUltimosSelecionados(selecionados)
    setUltimoNumTimes(numTimes)
    setResultado(sortear(selecionados, numTimes))
  }

  function handleRessortear() {
    setResultado(sortear(ultimosSelecionados, ultimoNumTimes))
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="bg-green-600 text-white px-4 pt-12 pb-4 safe-area-top">
        <button
          onClick={() => {
            setResultado(null)
            if (resultado) {
              // volta para seleção
            } else {
              onVoltar()
            }
          }}
          className="flex items-center gap-1 text-green-100 text-sm mb-2 hover:text-white transition-colors"
        >
          {resultado ? '‹ Nova seleção' : `‹ ${grupoNome}`}
        </button>
        <h1 className="text-xl font-bold">{resultado ? 'Times sorteados' : 'Sortear times'}</h1>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-4 overflow-y-auto">
        {resultado ? (
          <ResultadoSorteioView resultado={resultado} grupoNome={grupoNome} onRessortear={handleRessortear} />
        ) : (
          <SelecaoJogadores jogadores={jogadores} onSortear={handleSortear} />
        )}
      </main>
    </div>
  )
}
