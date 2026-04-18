import type { ResultadoSorteio } from '../../../types'
import { PALETA_TIMES } from '../../../lib/cores'
import { AvatarJogador } from '../AvatarJogador'

export const LISTA_W = 540
export const LISTA_H = 960

interface Props {
  resultado: ResultadoSorteio
  grupoNome: string
}

export function ListaCard({ resultado, grupoNome }: Props) {
  const { times } = resultado

  return (
    <div
      style={{
        width: LISTA_W,
        height: LISTA_H,
        background: '#f1f5f9',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: '#16a34a',
          padding: '22px 24px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flexShrink: 0,
        }}
      >
        <div style={{ fontSize: 34 }}>⚽</div>
        <div>
          <div
            style={{
              fontSize: 11,
              color: '#bbf7d0',
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 3,
            }}
          >
            Times Sorteados
          </div>
          <div style={{ fontSize: 22, color: '#fff', fontWeight: 700 }}>{grupoNome}</div>
        </div>
      </div>

      {/* Times empilhados — flex:1 para preencher */}
      <div
        style={{
          flex: 1,
          padding: '16px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {times.map((time, idx) => {
          const cor = PALETA_TIMES[idx % PALETA_TIMES.length]
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                background: '#fff',
                borderRadius: 14,
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Cabeçalho do time */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: cor.fundo,
                  flexShrink: 0,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: '#fff',
                      opacity: 0.8,
                    }}
                  />
                  <span
                    style={{
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: 15,
                      letterSpacing: 0.5,
                    }}
                  >
                    Time {idx + 1}
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>
                    ({time.jogadores.length} jogadores)
                  </span>
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: 20,
                    padding: '4px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: 500 }}>
                    Média
                  </span>
                  <span style={{ color: '#fff', fontSize: 16, fontWeight: 800 }}>
                    {time.media.toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Lista de jogadores — flex:1 */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  padding: '4px 0',
                }}
              >
                {time.jogadores.map((j, jIdx) => (
                  <div
                    key={j.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '8px 16px',
                      borderBottom:
                        jIdx < time.jogadores.length - 1 ? '1px solid #f1f5f9' : 'none',
                    }}
                  >
                    <AvatarJogador
                      jogador={j}
                      tamanho={38}
                      corFundo={cor.fundo}
                      corBorda={cor.borda}
                    />
                    <span
                      style={{
                        flex: 1,
                        fontSize: 14,
                        color: '#1e293b',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {j.nome}
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: cor.fundo,
                        background: cor.fundoClaro,
                        padding: '3px 10px',
                        borderRadius: 8,
                        flexShrink: 0,
                      }}
                    >
                      {j.nota.toFixed(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Rodapé */}
      <div
        style={{
          padding: '12px 24px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
          background: '#e2e8f0',
        }}
      >
        <span style={{ color: '#94a3b8', fontSize: 11 }}>
          Δ {resultado.diferencaMaxMin.toFixed(2)} pts de desequilíbrio
        </span>
        <span style={{ color: '#16a34a', fontSize: 13, fontWeight: 700 }}>⚽ Team Sorter</span>
      </div>
    </div>
  )
}
