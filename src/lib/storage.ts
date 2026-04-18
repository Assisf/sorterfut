import type { Grupo, Jogador } from '../types'

const GRUPOS_KEY = 'teamsorter:grupos'
const JOGADORES_KEY = 'teamsorter:jogadores'

function lerGrupos(): Grupo[] {
  try {
    return JSON.parse(localStorage.getItem(GRUPOS_KEY) ?? '[]')
  } catch {
    return []
  }
}

function salvarGrupos(grupos: Grupo[]): void {
  localStorage.setItem(GRUPOS_KEY, JSON.stringify(grupos))
}

function lerJogadores(): Jogador[] {
  try {
    return JSON.parse(localStorage.getItem(JOGADORES_KEY) ?? '[]')
  } catch {
    return []
  }
}

function salvarJogadores(jogadores: Jogador[]): void {
  localStorage.setItem(JOGADORES_KEY, JSON.stringify(jogadores))
}

// --- Grupos ---

export function getGrupos(): Grupo[] {
  return lerGrupos().sort(
    (a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime()
  )
}

export function criarGrupo(grupo: Grupo): void {
  const grupos = lerGrupos()
  salvarGrupos([...grupos, grupo])
}

export function atualizarGrupo(id: string, nome: string): void {
  const grupos = lerGrupos().map((g) => (g.id === id ? { ...g, nome } : g))
  salvarGrupos(grupos)
}

export function excluirGrupo(id: string): void {
  salvarGrupos(lerGrupos().filter((g) => g.id !== id))
  // cascade: remove jogadores do grupo
  salvarJogadores(lerJogadores().filter((j) => j.grupoId !== id))
}

// --- Jogadores ---

export function getJogadoresPorGrupo(grupoId: string): Jogador[] {
  return lerJogadores()
    .filter((j) => j.grupoId === grupoId)
    .sort((a, b) => b.nota - a.nota)
}

export function criarJogador(jogador: Jogador): void {
  const jogadores = lerJogadores()
  salvarJogadores([...jogadores, jogador])
}

export function atualizarJogador(jogador: Jogador): void {
  const jogadores = lerJogadores().map((j) =>
    j.id === jogador.id ? jogador : j
  )
  salvarJogadores(jogadores)
}

export function excluirJogador(id: string): void {
  salvarJogadores(lerJogadores().filter((j) => j.id !== id))
}

export function importarJogadores(jogadores: Jogador[]): void {
  const existentes = lerJogadores()
  salvarJogadores([...existentes, ...jogadores])
}
