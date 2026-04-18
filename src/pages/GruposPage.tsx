import { useState } from 'react'
import type { Grupo, Pagina } from '../types'
import { useGrupos } from '../hooks/useGrupos'
import { ListaGrupos } from '../components/grupos/ListaGrupos'
import { FormGrupo } from '../components/grupos/FormGrupo'
import { Button } from '../components/ui/Button'

interface Props {
  onNavegar: (pagina: Pagina) => void
}

export function GruposPage({ onNavegar }: Props) {
  const { grupos, criar, atualizar, excluir } = useGrupos()
  const [formAberto, setFormAberto] = useState(false)
  const [grupoEmEdicao, setGrupoEmEdicao] = useState<Grupo | null>(null)

  function handleSalvar(nome: string) {
    if (grupoEmEdicao) {
      atualizar(grupoEmEdicao.id, nome)
    } else {
      criar(nome)
    }
  }

  function handleEditar(grupo: Grupo) {
    setGrupoEmEdicao(grupo)
    setFormAberto(true)
  }

  function handleFecharForm() {
    setFormAberto(false)
    setGrupoEmEdicao(null)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="bg-green-600 text-white px-4 pt-12 pb-6 safe-area-top">
        <h1 className="text-2xl font-bold">⚽ Team Sorter</h1>
        <p className="text-green-100 text-sm mt-1">Sorteio equilibrado de times</p>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-4 overflow-y-auto">
        <ListaGrupos
          grupos={grupos}
          onEntrar={(g) => onNavegar({ nome: 'jogadores', grupoId: g.id, grupoNome: g.nome })}
          onEditar={handleEditar}
          onExcluir={excluir}
        />
      </main>

      {/* FAB */}
      <div className="px-4 pb-6 pt-2 safe-area-bottom">
        <Button variante="primary" fullWidth onClick={() => setFormAberto(true)} className="py-4 text-base shadow-lg">
          + Novo grupo
        </Button>
      </div>

      <FormGrupo
        aberto={formAberto}
        grupoEmEdicao={grupoEmEdicao}
        onSalvar={handleSalvar}
        onFechar={handleFecharForm}
      />
    </div>
  )
}
