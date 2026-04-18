import type { ResultadoSorteio } from '../../../types'
import { PALETA_TIMES } from '../../../lib/cores'
import { AvatarJogador } from '../AvatarJogador'

export const CONFRONTO_W = 540
export const CONFRONTO_H = 960

interface Props {
  resultado: ResultadoSorteio
  grupoNome: string
}

export function ConfrontoCard({ resultado, grupoNome }: Props) {
  const [t1, t2] = resultado.times
  const cor1 = PALETA_TIMES[0]
  const cor2 = PALETA_TIMES[1]

  const maisForte = t1.media >= t2.media ? 0 : 1

  return (
    <div
      style={{
        width: CONFRONTO_W,
        height: CONFRONTO_H,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        overflow: 'hidden',
        background: '#0f172a',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(90deg, #1e3a5f 0%, #1e1b4b 50%, #1e3a5f 100%)',
          padding: '22px 20px 18px',
          textAlign: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: '#94a3b8',
            letterSpacing: 3,
            textTransform: 'uppercase',
            fontWeight: 600,
            marginBottom: 6,
          }}
        >
          ⚽ &nbsp;{grupoNome}
        </div>
        <div style={{ fontSize: 15, color: '#e2e8f0', fontWeight: 700, letterSpacing: 1 }}>
          CONFRONTO DE TIMES
        </div>
      </div>

      {/* Médias em destaque */}
      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          background: 'rgba(255,255,255,0.03)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: '20px 24px',
            background: `${cor1.fundo}22`,
            borderRight: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              background: cor1.fundo,
              color: '#fff',
              fontSize: 12,
              fontWeight: 700,
              padding: '4px 14px',
              borderRadius: 20,
              letterSpacing: 1,
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Time 1
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
            {t1.media.toFixed(1)}
          </div>
          {maisForte === 0 && (
            <div style={{ fontSize: 11, color: '#4ade80', fontWeight: 600, marginTop: 2 }}>
              ▲ mais forte
            </div>
          )}
        </div>

        <div
          style={{
            width: 72,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 4,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: '#fbbf24',
              letterSpacing: -1,
              lineHeight: 1,
            }}
          >
            VS
          </div>
          <div style={{ fontSize: 10, color: '#475569', fontWeight: 600 }}>
            Δ {resultado.diferencaMaxMin.toFixed(2)}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: '20px 24px',
            background: `${cor2.fundo}22`,
            borderLeft: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              background: cor2.fundo,
              color: '#fff',
              fontSize: 12,
              fontWeight: 700,
              padding: '4px 14px',
              borderRadius: 20,
              letterSpacing: 1,
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Time 2
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
            {t2.media.toFixed(1)}
          </div>
          {maisForte === 1 && (
            <div style={{ fontSize: 11, color: '#4ade80', fontWeight: 600, marginTop: 2 }}>
              ▲ mais forte
            </div>
          )}
        </div>
      </div>

      {/* Jogadores lado a lado — flex:1 para preencher */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Time 1 */}
        <div
          style={{
            flex: 1,
            padding: '16px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            justifyContent: 'center',
          }}
        >
          {t1.jogadores.map((j) => (
            <div key={j.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AvatarJogador jogador={j} tamanho={44} corFundo={cor1.fundo} corBorda={cor1.borda} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 14,
                    color: '#e2e8f0',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {j.nome}
                </div>
                <div style={{ fontSize: 12, color: cor1.borda, fontWeight: 700, marginTop: 1 }}>
                  {j.nota.toFixed(1)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Divisor */}
        <div
          style={{
            width: 1,
            background: 'rgba(255,255,255,0.08)',
            margin: '12px 0',
            flexShrink: 0,
          }}
        />

        {/* Time 2 */}
        <div
          style={{
            flex: 1,
            padding: '16px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            justifyContent: 'center',
          }}
        >
          {t2.jogadores.map((j) => (
            <div key={j.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AvatarJogador jogador={j} tamanho={44} corFundo={cor2.fundo} corBorda={cor2.borda} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 14,
                    color: '#e2e8f0',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {j.nome}
                </div>
                <div style={{ fontSize: 12, color: cor2.borda, fontWeight: 700, marginTop: 1 }}>
                  {j.nota.toFixed(1)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rodapé */}
      <div
        style={{
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(0,0,0,0.3)',
          flexShrink: 0,
        }}
      >
        <span style={{ color: '#4ade80', fontSize: 13, fontWeight: 700 }}>⚽ Team Sorter</span>
        <span style={{ color: '#334155', fontSize: 11 }}>sorteio equilibrado</span>
      </div>
    </div>
  )
}
