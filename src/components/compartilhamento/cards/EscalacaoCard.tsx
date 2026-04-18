import type { ResultadoSorteio } from '../../../types'
import { PALETA_TIMES } from '../../../lib/cores'
import { AvatarJogador } from '../AvatarJogador'

export const ESCALACAO_W = 540
export const ESCALACAO_H = 960

const HEADER_H = 100
const FOOTER_H = 55

interface Props {
  resultado: ResultadoSorteio
  grupoNome: string
}

export function EscalacaoCard({ resultado, grupoNome }: Props) {
  const { times } = resultado
  const numTimes = times.length
  const avatarSize = numTimes <= 2 ? 48 : numTimes <= 3 ? 40 : 32

  return (
    <div
      style={{
        width: ESCALACAO_W,
        height: ESCALACAO_H,
        background: 'linear-gradient(150deg, #081c0e 0%, #0f3320 45%, #081c0e 100%)',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          height: HEADER_H,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          position: 'relative',
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: '#4ade80',
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          ⚽ &nbsp;TIMES SORTEADOS
        </div>
        <div style={{ fontSize: 22, color: '#f1f5f9', fontWeight: 700, lineHeight: 1.2 }}>
          {grupoNome}
        </div>
      </div>

      {/* Field: times em colunas */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          gap: 10,
          padding: '14px 16px',
          position: 'relative',
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 38px, rgba(255,255,255,0.02) 38px, rgba(255,255,255,0.02) 39px)',
        }}
      >
        {times.map((time, idx) => {
          const cor = PALETA_TIMES[idx % PALETA_TIMES.length]

          return (
            <div
              key={idx}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                background: 'rgba(255,255,255,0.04)',
                borderRadius: 14,
                border: `1px solid ${cor.borda}35`,
                overflow: 'hidden',
              }}
            >
              {/* Cabeçalho do time */}
              <div
                style={{
                  background: cor.fundo,
                  padding: '10px 10px',
                  textAlign: 'center',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: numTimes <= 3 ? 14 : 12,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}
                >
                  Time {idx + 1}
                </div>
              </div>

              {/* Jogadores — flex:1 para preencher espaço */}
              <div
                style={{
                  padding: '10px 8px',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                  justifyContent: 'center',
                }}
              >
                {time.jogadores.map((j) => (
                  <div
                    key={j.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: numTimes <= 3 ? 8 : 5,
                    }}
                  >
                    <AvatarJogador
                      jogador={j}
                      tamanho={avatarSize}
                      corFundo={cor.fundo}
                      corBorda={cor.borda}
                    />
                    <div
                      style={{
                        flex: 1,
                        minWidth: 0,
                        fontSize: numTimes <= 2 ? 13 : numTimes <= 3 ? 12 : 10,
                        color: '#e2e8f0',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {j.nome}
                    </div>
                    <div
                      style={{
                        fontSize: numTimes <= 3 ? 12 : 10,
                        color: cor.borda,
                        fontWeight: 700,
                        background: 'rgba(255,255,255,0.08)',
                        padding: '2px 6px',
                        borderRadius: 6,
                        flexShrink: 0,
                      }}
                    >
                      {j.nota.toFixed(1)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Média */}
              <div
                style={{
                  background: 'rgba(0,0,0,0.35)',
                  padding: '9px 10px',
                  textAlign: 'center',
                  borderTop: `1px solid ${cor.borda}25`,
                  flexShrink: 0,
                }}
              >
                <span style={{ color: '#94a3b8', fontSize: 11 }}>Média </span>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>
                  {time.media.toFixed(1)}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Rodapé */}
      <div
        style={{
          height: FOOTER_H,
          flexShrink: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 20px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          boxSizing: 'border-box',
        }}
      >
        <span style={{ color: '#4ade80', fontSize: 13, fontWeight: 700, letterSpacing: 0.5 }}>
          ⚽ Team Sorter
        </span>
        <span style={{ color: '#475569', fontSize: 11 }}>
          Δ {resultado.diferencaMaxMin.toFixed(2)} pts entre os times
        </span>
      </div>
    </div>
  )
}
