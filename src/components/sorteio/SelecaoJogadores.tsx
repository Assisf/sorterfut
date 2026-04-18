import { useState } from 'react'
import type { Jogador } from '../../types'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'

interface Props {
  jogadores: Jogador[]
  onSortear: (selecionados: Jogador[], numTimes: number) => void
}

export function SelecaoJogadores({ jogadores, onSortear }: Props) {
  const [selecionados, setSelecionados] = useState<Set<string>>(
    new Set(jogadores.map((j) => j.id))
  )
  const [numTimes, setNumTimes] = useState(2)

  function toggleJogador(id: string) {
    setSelecionados((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleTodos() {
    if (selecionados.size === jogadores.length) {
      setSelecionados(new Set())
    } else {
      setSelecionados(new Set(jogadores.map((j) => j.id)))
    }
  }

  const jogadoresSelecionados = jogadores.filter((j) => selecionados.has(j.id))
  const podeSort = jogadoresSelecionados.length >= numTimes

  function handleSortear() {
    if (!podeSort) return
    onSortear(jogadoresSelecionados, numTimes)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Número de times */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-4">
        <p className="text-sm font-medium text-gray-700 mb-3">Número de times</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setNumTimes((n) => Math.max(2, n - 1))}
            className="w-10 h-10 rounded-xl border border-gray-300 flex items-center justify-center text-lg font-bold text-gray-600 hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-40"
            disabled={numTimes <= 2}
          >
            −
          </button>
          <span className="text-2xl font-bold text-gray-900 w-8 text-center">{numTimes}</span>
          <button
            onClick={() => setNumTimes((n) => Math.min(10, n + 1))}
            className="w-10 h-10 rounded-xl border border-gray-300 flex items-center justify-center text-lg font-bold text-gray-600 hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-40"
            disabled={numTimes >= 10}
          >
            +
          </button>
        </div>
      </div>

      {/* Lista de jogadores */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <p className="text-sm font-medium text-gray-700">
            Jogadores{' '}
            <span className="text-gray-400">
              ({selecionados.size}/{jogadores.length})
            </span>
          </p>
          <button
            onClick={toggleTodos}
            className="text-xs text-green-700 font-medium hover:text-green-800"
          >
            {selecionados.size === jogadores.length ? 'Desmarcar todos' : 'Selecionar todos'}
          </button>
        </div>

        <ul>
          {jogadores.map((j, idx) => {
            const ativo = selecionados.has(j.id)
            return (
              <li key={j.id}>
                <button
                  onClick={() => toggleJogador(j.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                    ativo ? 'bg-white' : 'bg-gray-50'
                  } ${idx < jogadores.length - 1 ? 'border-b border-gray-100' : ''}`}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                      ativo ? 'bg-green-600 border-green-600' : 'border-gray-300 bg-white'
                    }`}
                  >
                    {ativo && <span className="text-white text-xs">✓</span>}
                  </div>

                  {j.foto ? (
                    <img src={j.foto} alt={j.nome} className="w-8 h-8 rounded-full object-cover shrink-0" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm shrink-0">
                      👤
                    </div>
                  )}

                  <span className={`flex-1 text-sm font-medium ${ativo ? 'text-gray-900' : 'text-gray-400 line-through'}`}>
                    {j.nome}
                  </span>

                  <Badge cor={ativo ? 'green' : 'gray'}>{j.nota.toFixed(1)}</Badge>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Aviso */}
      {!podeSort && jogadoresSelecionados.length > 0 && (
        <p className="text-xs text-red-600 text-center">
          Selecione pelo menos {numTimes} jogadores (1 por time)
        </p>
      )}

      <Button
        variante="primary"
        fullWidth
        onClick={handleSortear}
        disabled={!podeSort}
        className="py-4 text-base"
      >
        ⚽ Sortear {numTimes} times
      </Button>
    </div>
  )
}
