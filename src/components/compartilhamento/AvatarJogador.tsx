import type { Jogador } from '../../types'

interface Props {
  jogador: Jogador
  tamanho: number
  corFundo: string
  corBorda: string
}

function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/)
  if (partes.length === 1) return partes[0][0]?.toUpperCase() ?? '?'
  return ((partes[0][0] ?? '') + (partes[partes.length - 1][0] ?? '')).toUpperCase()
}

export function AvatarJogador({ jogador, tamanho, corFundo, corBorda }: Props) {
  const borderWidth = Math.max(2, Math.round(tamanho * 0.06))
  const fontSize = Math.round(tamanho * 0.38)

  const base: React.CSSProperties = {
    width: tamanho,
    height: tamanho,
    borderRadius: '50%',
    border: `${borderWidth}px solid ${corBorda}`,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    boxSizing: 'border-box',
  }

  if (jogador.foto) {
    return (
      <div style={base}>
        <img
          src={jogador.foto}
          alt={jogador.nome}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          crossOrigin="anonymous"
        />
      </div>
    )
  }

  return (
    <div
      style={{
        ...base,
        background: corFundo,
      }}
    >
      <span
        style={{
          color: '#fff',
          fontWeight: 700,
          fontSize,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          lineHeight: 1,
          userSelect: 'none',
        }}
      >
        {iniciais(jogador.nome)}
      </span>
    </div>
  )
}
