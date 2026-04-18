import { useRef, useState, useEffect } from 'react'
import type { Time } from '../../types'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import {
  capturarElemento,
  baixarImagem,
  copiarImagem,
  compartilharImagem,
  podeCopiarImagem,
  podeCompartilhar,
} from '../../lib/compartilhar'
import { TimeCard, TIME_CARD_W, TIME_CARD_H } from './cards/TimeCard'

// Preview proporcional 9:16
const PREVIEW_W = 200
const PREVIEW_H = Math.round(PREVIEW_W * (TIME_CARD_H / TIME_CARD_W)) // ≈ 356

interface Props {
  aberto: boolean
  time: Time
  indice: number
  grupoNome: string
  onFechar: () => void
}

type StatusAcao = 'idle' | 'gerando' | 'ok' | 'erro'

export function CompartilharTimeModal({ aberto, time, indice, grupoNome, onFechar }: Props) {
  const [status, setStatus] = useState<Record<string, StatusAcao>>({})
  const captureRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (aberto) setStatus({})
  }, [aberto])

  async function capturar(): Promise<Blob | null> {
    if (!captureRef.current) return null
    try {
      return await capturarElemento(captureRef.current, 2)
    } catch {
      return null
    }
  }

  async function handleAcao(acao: string, fn: (blob: Blob) => Promise<void>) {
    setStatus((s) => ({ ...s, [acao]: 'gerando' }))
    const blob = await capturar()
    if (!blob) {
      setStatus((s) => ({ ...s, [acao]: 'erro' }))
      setTimeout(() => setStatus((s) => ({ ...s, [acao]: 'idle' })), 2000)
      return
    }
    try {
      await fn(blob)
      setStatus((s) => ({ ...s, [acao]: 'ok' }))
      setTimeout(() => setStatus((s) => ({ ...s, [acao]: 'idle' })), 2000)
    } catch {
      setStatus((s) => ({ ...s, [acao]: 'erro' }))
      setTimeout(() => setStatus((s) => ({ ...s, [acao]: 'idle' })), 2000)
    }
  }

  const previewScale = PREVIEW_W / TIME_CARD_W
  const gerandoAlguma = Object.values(status).some((s) => s === 'gerando')

  function labelAcao(acao: string, padrao: string) {
    const s = status[acao]
    if (s === 'gerando') return '⏳ Gerando...'
    if (s === 'ok') return '✅ Pronto!'
    if (s === 'erro') return '❌ Erro'
    return padrao
  }

  return (
    <Modal
      aberto={aberto}
      titulo={`Compartilhar Time ${indice + 1}`}
      onFechar={onFechar}
      largura="md"
    >
      <div className="flex flex-col gap-4">
        {/* Preview 9:16 */}
        <div className="flex justify-center">
          <div
            style={{
              width: PREVIEW_W,
              height: PREVIEW_H,
              overflow: 'hidden',
              borderRadius: 10,
              boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
            }}
          >
            <div
              style={{
                transform: `scale(${previewScale})`,
                transformOrigin: 'top left',
                width: TIME_CARD_W,
                pointerEvents: 'none',
              }}
            >
              <TimeCard time={time} indice={indice} grupoNome={grupoNome} />
            </div>
          </div>
        </div>

        {/* Ações */}
        <div className="flex flex-col gap-2">
          <Button
            variante="primary"
            fullWidth
            disabled={gerandoAlguma}
            onClick={() =>
              handleAcao('baixar', (b) =>
                Promise.resolve(baixarImagem(b, `time-${indice + 1}.png`))
              )
            }
          >
            {labelAcao('baixar', '⬇️ Baixar PNG')}
          </Button>

          <div className="flex gap-2">
            {podeCopiarImagem() && (
              <Button
                variante="secondary"
                fullWidth
                disabled={gerandoAlguma}
                onClick={() => handleAcao('copiar', copiarImagem)}
              >
                {labelAcao('copiar', '📋 Copiar imagem')}
              </Button>
            )}

            {podeCompartilhar() && (
              <Button
                variante="secondary"
                fullWidth
                disabled={gerandoAlguma}
                onClick={() =>
                  handleAcao('compartilhar', (b) => compartilharImagem(b).then(() => {}))
                }
              >
                {labelAcao('compartilhar', '📲 Compartilhar')}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Card oculto para captura em alta resolução */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: '-9999px',
          zIndex: -1,
          pointerEvents: 'none',
        }}
      >
        <div ref={captureRef}>
          <TimeCard time={time} indice={indice} grupoNome={grupoNome} />
        </div>
      </div>
    </Modal>
  )
}
