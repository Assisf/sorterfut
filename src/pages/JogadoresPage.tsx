import { useState } from 'react'
import type { Jogador, Pagina } from '../types'
import { useJogadores } from '../hooks/useJogadores'
import { ListaJogadores } from '../components/jogadores/ListaJogadores'
import { FormJogador } from '../components/jogadores/FormJogador'
import { ImportacaoJogadores } from '../components/jogadores/ImportacaoJogadores'
import { Button } from '../components/ui/Button'

interface Props {
  grupoId: string
  grupoNome: string
  onNavegar: (pagina: Pagina) => void
  onVoltar: () => void
}

export function JogadoresPage({ grupoId, grupoNome, onNavegar, onVoltar }: Props) {
  const { jogadores, criar, atualizar, excluir, importar } = useJogadores(grupoId)
  const [formAberto, setFormAberto] = useState(false)
  const [importacaoAberta, setImportacaoAberta] = useState(false)
  const [jogadorEmEdicao, setJogadorEmEdicao] = useState<Jogador | null>(null)

  function handleSalvar(nome: string, nota: number, foto?: string) {
    if (jogadorEmEdicao) {
      atualizar({ ...jogadorEmEdicao, nome, nota, foto })
    } else {
      criar(nome, nota, foto)
    }
  }

  function handleEditar(jogador: Jogador) {
    setJogadorEmEdicao(jogador)
    setFormAberto(true)
  }

  function handleFecharForm() {
    setFormAberto(false)
    setJogadorEmEdicao(null)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="bg-green-600 text-white px-4 pt-12 pb-4 safe-area-top">
        <button
          onClick={onVoltar}
          className="flex items-center gap-1 text-green-100 text-sm mb-2 hover:text-white transition-colors"
        >
          ‹ Grupos
        </button>
        <h1 className="text-xl font-bold truncate">{grupoNome}</h1>
        <p className="text-green-100 text-sm mt-0.5">{jogadores.length} jogadores</p>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-4 overflow-y-auto">
        <ListaJogadores
          jogadores={jogadores}
          onEditar={handleEditar}
          onExcluir={excluir}
        />
      </main>

      {/* Ações no rodapé */}
      <div className="px-4 pb-6 pt-2 safe-area-bottom flex flex-col gap-2">
        {jogadores.length >= 2 && (
          <Button
            variante="primary"
            fullWidth
            onClick={() => onNavegar({ nome: 'sorteio', grupoId, grupoNome })}
            className="py-3.5 text-base shadow-lg"
          >
            ⚽ Sortear times
          </Button>
        )}
        <div className="flex gap-2">
          <Button
            variante="secondary"
            fullWidth
            onClick={() => setImportacaoAberta(true)}
          >
            📥 Importar lista
          </Button>
          <Button
            variante="secondary"
            fullWidth
            onClick={() => setFormAberto(true)}
          >
            + Adicionar
          </Button>
        </div>
      </div>

      <FormJogador
        aberto={formAberto}
        jogadorEmEdicao={jogadorEmEdicao}
        onSalvar={handleSalvar}
        onFechar={handleFecharForm}
      />

      <ImportacaoJogadores
        aberto={importacaoAberta}
        onImportar={importar}
        onFechar={() => setImportacaoAberta(false)}
      />
    </div>
  )
}
