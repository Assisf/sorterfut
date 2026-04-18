import { useState } from 'react'
import type { Jogador } from '../../types'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { Badge } from '../ui/Badge'

interface Props {
  jogadores: Jogador[]
  onEditar: (jogador: Jogador) => void
  onExcluir: (id: string) => void
}

function corNota(nota: number): 'green' | 'blue' | 'yellow' | 'red' {
  if (nota >= 8) return 'green'
  if (nota >= 6) return 'blue'
  if (nota >= 4) return 'yellow'
  return 'red'
}

export function ListaJogadores({ jogadores, onEditar, onExcluir }: Props) {
  const [confirmarExclusao, setConfirmarExclusao] = useState<Jogador | null>(null)

  if (jogadores.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <span className="text-4xl mb-3">👤</span>
        <p className="text-sm font-medium text-gray-500">Nenhum jogador ainda</p>
        <p className="text-xs mt-1">Adicione jogadores manualmente ou importe uma lista</p>
      </div>
    )
  }

  return (
    <>
      <ul className="flex flex-col gap-2">
        {jogadores.map((j) => (
          <li
            key={j.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 px-4 py-3"
          >
            {j.foto ? (
              <img src={j.foto} alt={j.nome} className="w-10 h-10 rounded-full object-cover shrink-0" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-lg shrink-0">
                👤
              </div>
            )}

            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{j.nome}</p>
            </div>

            <Badge cor={corNota(j.nota)}>{j.nota.toFixed(1)}</Badge>

            <div className="flex gap-1 shrink-0">
              <button
                onClick={() => onEditar(j)}
                className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Editar"
              >
                ✏️
              </button>
              <button
                onClick={() => setConfirmarExclusao(j)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                aria-label="Excluir"
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>

      <Modal
        aberto={!!confirmarExclusao}
        titulo="Excluir jogador"
        onFechar={() => setConfirmarExclusao(null)}
        largura="sm"
      >
        <p className="text-sm text-gray-600 mb-4">
          Excluir <strong>{confirmarExclusao?.nome}</strong>? Essa ação não pode ser desfeita.
        </p>
        <div className="flex gap-2 justify-end">
          <Button variante="ghost" onClick={() => setConfirmarExclusao(null)}>
            Cancelar
          </Button>
          <Button
            variante="danger"
            onClick={() => {
              if (confirmarExclusao) onExcluir(confirmarExclusao.id)
              setConfirmarExclusao(null)
            }}
          >
            Excluir
          </Button>
        </div>
      </Modal>
    </>
  )
}
