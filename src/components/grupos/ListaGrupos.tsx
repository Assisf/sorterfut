import { useState } from 'react'
import type { Grupo } from '../../types'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

interface Props {
  grupos: Grupo[]
  onEntrar: (grupo: Grupo) => void
  onEditar: (grupo: Grupo) => void
  onExcluir: (id: string) => void
}

export function ListaGrupos({ grupos, onEntrar, onEditar, onExcluir }: Props) {
  const [confirmarExclusao, setConfirmarExclusao] = useState<Grupo | null>(null)

  if (grupos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <span className="text-5xl mb-3">👥</span>
        <p className="text-base font-medium text-gray-500">Nenhum grupo ainda</p>
        <p className="text-sm mt-1">Crie um grupo para começar</p>
      </div>
    )
  }

  return (
    <>
      <ul className="flex flex-col gap-3">
        {grupos.map((g) => (
          <li
            key={g.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
          >
            <button
              onClick={() => onEntrar(g)}
              className="w-full flex items-center gap-3 px-4 py-4 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors"
            >
              <span className="text-2xl">⚽</span>
              <span className="flex-1 font-medium text-gray-900">{g.nome}</span>
              <span className="text-gray-400 text-sm">›</span>
            </button>
            <div className="flex border-t border-gray-100">
              <button
                onClick={() => onEditar(g)}
                className="flex-1 py-2.5 text-sm text-gray-600 hover:bg-gray-50 active:bg-gray-100 transition-colors flex items-center justify-center gap-1.5"
              >
                ✏️ Editar
              </button>
              <div className="w-px bg-gray-100" />
              <button
                onClick={() => setConfirmarExclusao(g)}
                className="flex-1 py-2.5 text-sm text-red-600 hover:bg-red-50 active:bg-red-100 transition-colors flex items-center justify-center gap-1.5"
              >
                🗑️ Excluir
              </button>
            </div>
          </li>
        ))}
      </ul>

      <Modal
        aberto={!!confirmarExclusao}
        titulo="Excluir grupo"
        onFechar={() => setConfirmarExclusao(null)}
        largura="sm"
      >
        <p className="text-sm text-gray-600 mb-4">
          Excluir <strong>{confirmarExclusao?.nome}</strong>? Todos os jogadores do grupo serão
          apagados. Essa ação não pode ser desfeita.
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
