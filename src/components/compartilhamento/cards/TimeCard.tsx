import type { Time } from '../../../types'
import { PALETA_TIMES } from '../../../lib/cores'
import { AvatarJogador } from '../AvatarJogador'

export const TIME_CARD_W = 540
export const TIME_CARD_H = 960

const HEADER_H = 100
const GOAL_AREA_H = 90
const HALFWAY_H = 40
const FOOTER_H = 60
// Field height = 960 - 100 - 60 = 800px
// Player rows area = 800 - 90 - 40 = 670px (distributed via flex:1)

function distribuirEmLinhas(n: number): number[] {
  if (n <= 3) return [n]
  if (n === 4) return [2, 2]
  if (n === 5) return [2, 2, 1]
  if (n === 6) return [2, 2, 2]
  if (n === 7) return [3, 2, 2]
  if (n === 8) return [3, 3, 2]
  if (n === 9) return [3, 3, 3]
  if (n === 10) return [3, 3, 2, 2]
  if (n === 11) return [3, 3, 4, 1]
  const rows: number[] = []
  let rem = n
  while (rem > 0) {
    const r = Math.min(4, rem)
    rows.push(r)
    rem -= r
  }
  return rows
}

interface Props {
  time: Time
  indice: number
  grupoNome: string
}

export function TimeCard({ time, indice, grupoNome }: Props) {
  const cor = PALETA_TIMES[indice % PALETA_TIMES.length]
  const nome = `Time ${indice + 1}`
  const dist = distribuirEmLinhas(time.jogadores.length)
  const rows: typeof time.jogadores[] = []
  let cursor = 0
  for (const count of dist) {
    rows.push(time.jogadores.slice(cursor, cursor + count))
    cursor += count
  }

  const maxPerRow = Math.max(...dist)
  const avatarSize = maxPerRow >= 4 ? 48 : 56

  return (
    <div
      style={{
        width: TIME_CARD_W,
        height: TIME_CARD_H,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          height: HEADER_H,
          flexShrink: 0,
          background: cor.fundo,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 18px)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderWidth: `0 ${HEADER_H * 1.4}px ${HEADER_H}px 0`,
            borderColor: `transparent rgba(0,0,0,0.15) transparent transparent`,
          }}
        />
        <div
          style={{
            fontSize: 11,
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: 3,
            textTransform: 'uppercase',
            fontWeight: 600,
            marginBottom: 6,
            position: 'relative',
          }}
        >
          ⚽&nbsp;&nbsp;{grupoNome}
        </div>
        <div
          style={{
            fontSize: 34,
            color: '#fff',
            fontWeight: 900,
            letterSpacing: 3,
            textTransform: 'uppercase',
            position: 'relative',
            lineHeight: 1,
          }}
        >
          {nome}
        </div>
        <div
          style={{
            fontSize: 13,
            color: 'rgba(255,255,255,0.8)',
            fontWeight: 500,
            marginTop: 7,
            position: 'relative',
          }}
        >
          Média:&nbsp;
          <span style={{ fontWeight: 800, color: '#fff' }}>{time.media.toFixed(1)}</span>
          &nbsp;·&nbsp;
          {time.jogadores.length} jogadores
        </div>
      </div>

      {/* ── Field ── */}
      <div
        style={{
          flex: 1,
          background: 'linear-gradient(180deg, #14532d 0%, #166534 25%, #15803d 60%, #16a34a 100%)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* ── Goal area ── */}
        <div
          style={{
            height: GOAL_AREA_H,
            flexShrink: 0,
            position: 'relative',
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(0,0,0,0.07) 40px, rgba(0,0,0,0.07) 80px)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: (TIME_CARD_W - 190) / 2,
              width: 190,
              height: 12,
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '0 0 3px 3px',
              boxSizing: 'border-box',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 12,
              left: (TIME_CARD_W - 190) / 2,
              width: 190,
              height: 32,
              border: '2px solid rgba(255,255,255,0.75)',
              borderTop: 'none',
              boxSizing: 'border-box',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 12,
              left: (TIME_CARD_W - 330) / 2,
              width: 330,
              height: 72,
              border: '2px solid rgba(255,255,255,0.38)',
              borderTop: 'none',
              boxSizing: 'border-box',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 84,
              left: TIME_CARD_W / 2 - 4,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.5)',
            }}
          />
        </div>

        {/* ── Player rows — flex:1 fills remaining field height ── */}
        {rows.map((row, rowIdx) => (
          <div
            key={rowIdx}
            style={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: Math.max(24, Math.floor(380 / Math.max(row.length + 1, 2))),
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(0,0,0,0.07) 40px, rgba(0,0,0,0.07) 80px)',
            }}
          >
            {row.map((j) => (
              <div
                key={j.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: avatarSize,
                    height: avatarSize,
                    flexShrink: 0,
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
                      position: 'absolute',
                      bottom: -5,
                      right: -7,
                      background: cor.fundo,
                      border: `1.5px solid ${cor.borda}`,
                      borderRadius: 8,
                      padding: '2px 6px',
                      fontSize: 10,
                      fontWeight: 800,
                      color: '#fff',
                      lineHeight: 1.4,
                      whiteSpace: 'nowrap',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
                    }}
                  >
                    {j.nota.toFixed(1)}
                  </div>
                </div>
                <div
                  style={{
                    background: 'rgba(0,0,0,0.62)',
                    borderRadius: 5,
                    padding: '3px 8px',
                    fontSize: avatarSize >= 54 ? 11 : 10,
                    fontWeight: 600,
                    color: '#fff',
                    whiteSpace: 'nowrap',
                    maxWidth: 100,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    textAlign: 'center',
                    letterSpacing: 0.2,
                  }}
                >
                  {j.nome}
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* ── Halfway line ── */}
        <div
          style={{
            height: HALFWAY_H,
            flexShrink: 0,
            position: 'relative',
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(0,0,0,0.07) 40px, rgba(0,0,0,0.07) 80px)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: HALFWAY_H / 2 - 1,
              left: 0,
              width: TIME_CARD_W,
              height: 2,
              background: 'rgba(255,255,255,0.4)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: HALFWAY_H / 2 - 44,
              left: TIME_CARD_W / 2 - 44,
              width: 88,
              height: 88,
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.35)',
            }}
          />
        </div>
      </div>

      {/* ── Footer ── */}
      <div
        style={{
          height: FOOTER_H,
          flexShrink: 0,
          background: '#0f172a',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 24px',
          boxSizing: 'border-box',
        }}
      >
        <span style={{ color: '#4ade80', fontSize: 14, fontWeight: 700, letterSpacing: 0.5 }}>
          ⚽ Team Sorter
        </span>
        <span style={{ color: '#334155', fontSize: 11 }}>sorteio equilibrado</span>
      </div>
    </div>
  )
}
