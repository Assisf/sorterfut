import { useState, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Grupo } from '../types'
import * as storage from '../lib/storage'

export function useGrupos() {
  const [grupos, setGrupos] = useState<Grupo[]>(() => storage.getGrupos())

  const refresh = useCallback(() => {
    setGrupos(storage.getGrupos())
  }, [])

  const criar = useCallback((nome: string) => {
    const grupo: Grupo = {
      id: uuidv4(),
      nome: nome.trim(),
      criadoEm: new Date().toISOString(),
    }
    storage.criarGrupo(grupo)
    refresh()
    return grupo
  }, [refresh])

  const atualizar = useCallback((id: string, nome: string) => {
    storage.atualizarGrupo(id, nome.trim())
    refresh()
  }, [refresh])

  const excluir = useCallback((id: string) => {
    storage.excluirGrupo(id)
    refresh()
  }, [refresh])

  return { grupos, criar, atualizar, excluir, refresh }
}
