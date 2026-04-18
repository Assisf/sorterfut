import { useRef, useState, useEffect } from 'react'
import type { ResultadoSorteio } from '../../types'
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
import { EscalacaoCard, ESCALACAO_W, ESCALACAO_H } from './cards/EscalacaoCard'
import { ConfrontoCard, CONFRONTO_W, CONFRONTO_H } from './cards/ConfrontoCard'
import { ListaCard, LISTA_W, LISTA_H } from './cards/ListaCard'

type TipoLayout = 'escalacao' | 'confronto' | 'lista'

interface Props {
  aberto: boolean
  resultado: ResultadoSorteio
  grupoNome: string
  onFechar: () => void
}

// Preview 9:16 com altura proporcional
const PREVIEW_W = 200
const CARD_H_MAP = { escalacao: ESCALACAO_H, confronto: CONFRONTO_H, lista: LISTA_H }
const CARD_W_MAP = { escalacao: ESCALACAO_W, confronto: CONFRONTO_W, lista: LISTA_W }

interface LayoutOpcao {
  tipo: TipoLayout
  rotulo: string
  icone: string
  somenteDoisTimes?: boolean
}

const LAYOUTS: LayoutOpcao[] = [
  { tipo: 'escalacao', rotulo: 'Escalação', icone: '🟩' },
  { tipo: 'confronto', rotulo: 'Confronto', icone: '⚔️', somenteDoisTimes: true },
  { tipo: 'lista', rotulo: 'Lista', icone: '📋' },
]

type StatusAcao = 'idle' | 'gerando' | 'ok' | 'erro'

export function CompartilharModal({ aberto, resultado, grupoNome, onFechar }: Props) {
  const soDoisTimes = resultado.times.length === 2
  const defaultLayout: TipoLayout = soDoisTimes ? 'confronto' : 'escalacao'
  const [layout, setLayout] = useState<TipoLayout>(defaultLayout)
  const [status, setStatus] = useState<Record<string, StatusAcao>>({})
  const captureRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (aberto) {
      setLayout(soDoisTimes ? 'confronto' : 'escalacao')
      setStatus({})
    }
  }, [aberto, soDoisTimes])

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

  const cardW = CARD_W_MAP[layout]
  const cardH = CARD_H_MAP[layout]
  const previewScale = PREVIEW_W / cardW
  const previewH = Math.round(cardH * previewScale)

  function renderCard() {
    if (layout === 'confronto' && resultado.times.length >= 2) {
      return <ConfrontoCard resultado={resultado} grupoNome={grupoNome} />
    }
    if (layout === 'lista') {
      return <ListaCard resultado={resultado} grupoNome={grupoNome} />
    }
    return <EscalacaoCard resultado={resultado} grupoNome={grupoNome} />
  }

  const gerandoAlguma = Object.values(status).some((s) => s === 'gerando')

  function labelAcao(acao: string, padrao: string) {
    const s = status[acao]
    if (s === 'gerando') return '⏳ Gerando...'
    if (s === 'ok') return '✅ Pronto!'
    if (s === 'erro') return '❌ Erro'
    return padrao
  }

  return (
    <Modal aberto={aberto} titulo="Compartilhar resultado" onFechar={onFechar} largura="md">
      <div className="flex flex-col gap-4">
        {/* Seletor de layout */}
        <div className="flex gap-2">
          {LAYOUTS.filter((l) => !l.somenteDoisTimes || soDoisTimes).map((l) => (
            <button
              key={l.tipo}
              onClick={() => setLayout(l.tipo)}
              className={`flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl border text-xs font-medium transition-colors ${
                layout === l.tipo
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className="text-lg">{l.icone}</span>
              {l.rotulo}
            </button>
          ))}
        </div>

        {/* Preview 9:16 */}
        <div className="flex justify-center">
          <div
            style={{
              width: PREVIEW_W,
              height: previewH,
              overflow: 'hidden',
              borderRadius: 10,
              boxShadow: '0 4px 24px rgba(0,0,0,0.16)',
            }}
          >
            <div
              style={{
                transform: `scale(${previewScale})`,
                transformOrigin: 'top left',
                width: cardW,
                pointerEvents: 'none',
              }}
            >
              {renderCard()}
            </div>
          </div>
        </div>

        {/* Ações */}
        <div className="flex flex-col gap-2">
          <Button
            variante="primary"
            fullWidth
            disabled={gerandoAlguma}
            onClick={() => handleAcao('baixar', (b) => Promise.resolve(baixarImagem(b)))}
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
        <div ref={captureRef}>{renderCard()}</div>
      </div>
    </Modal>
  )
}
