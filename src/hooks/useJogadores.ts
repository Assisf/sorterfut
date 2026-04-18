import { useState, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Jogador } from '../types'
import * as storage from '../lib/storage'

export function useJogadores(grupoId: string) {
  const [jogadores, setJogadores] = useState<Jogador[]>(() =>
    storage.getJogadoresPorGrupo(grupoId)
  )

  const refresh = useCallback(() => {
    setJogadores(storage.getJogadoresPorGrupo(grupoId))
  }, [grupoId])

  const criar = useCallback(
    (nome: string, nota: number, foto?: string) => {
      const jogador: Jogador = {
        id: uuidv4(),
        grupoId,
        nome: nome.trim(),
        nota,
        foto,
        criadoEm: new Date().toISOString(),
      }
      storage.criarJogador(jogador)
      refresh()
      return jogador
    },
    [grupoId, refresh]
  )

  const atualizar = useCallback(
    (jogador: Jogador) => {
      storage.atualizarJogador(jogador)
      refresh()
    },
    [refresh]
  )

  const excluir = useCallback(
    (id: string) => {
      storage.excluirJogador(id)
      refresh()
    },
    [refresh]
  )

  const importar = useCallback(
    (entradas: { nome: string; nota: number }[]) => {
      const novos: Jogador[] = entradas.map((e) => ({
        id: uuidv4(),
        grupoId,
        nome: e.nome.trim(),
        nota: e.nota,
        criadoEm: new Date().toISOString(),
      }))
      storage.importarJogadores(novos)
      refresh()
    },
    [grupoId, refresh]
  )

  return { jogadores, criar, atualizar, excluir, importar, refresh }
}
