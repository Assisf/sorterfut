export interface Grupo {
  id: string
  nome: string
  criadoEm: string // ISO date string
}

export interface Jogador {
  id: string
  grupoId: string
  nome: string
  nota: number
  foto?: string
  criadoEm: string // ISO date string
}

export interface Time {
  jogadores: Jogador[]
  media: number
}

export interface ResultadoSorteio {
  times: Time[]
  desvio: number
  diferencaMaxMin: number
}

export type Pagina =
  | { nome: 'grupos' }
  | { nome: 'jogadores'; grupoId: string; grupoNome: string }
  | { nome: 'sorteio'; grupoId: string; grupoNome: string }
