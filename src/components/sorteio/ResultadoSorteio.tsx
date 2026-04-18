import { useState } from 'react'
import type { ResultadoSorteio as TResultado } from '../../types'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { formatarParaWhatsApp } from '../../lib/sorteio'
import { CompartilharModal } from '../compartilhamento/CompartilharModal'
import { CompartilharTimeModal } from '../compartilhamento/CompartilharTimeModal'

const EMOJIS_TIMES = ['🔵', '🔴', '🟢', '🟡', '🟠', '🟣', '⚫', '⚪', '🟤', '🔶']

interface Props {
  resultado: TResultado
  grupoNome: string
  onRessortear: () => void
}

function corDesequilibrio(diff: number): 'green' | 'yellow' | 'red' {
  if (diff <= 0.5) return 'green'
  if (diff <= 1.5) return 'yellow'
  return 'red'
}

export function ResultadoSorteioView({ resultado, grupoNome, onRessortear }: Props) {
  const [copiado, setCopiado] = useState(false)
  const [compartilharAberto, setCompartilharAberto] = useState(false)
  const [compartilharTimeIdx, setCompartilharTimeIdx] = useState<number | null>(null)

  async function handleCopiarTexto() {
    const texto = formatarParaWhatsApp(resultado)
    try {
      await navigator.clipboard.writeText(texto)
    } catch {
      const el = document.createElement('textarea')
      el.value = texto
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Badge de desequilíbrio */}
      <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3">
        <div>
          <p className="text-xs text-gray-500">Desequilíbrio</p>
          <p className="text-sm font-medium text-gray-800">
            Diferença entre o melhor e o pior time
          </p>
        </div>
        <Badge cor={corDesequilibrio(resultado.diferencaMaxMin)}>
          {resultado.diferencaMaxMin.toFixed(2)} pts
        </Badge>
      </div>

      {/* Times */}
      {resultado.times.map((time, idx) => (
        <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2">
              <span className="text-xl">{EMOJIS_TIMES[idx % EMOJIS_TIMES.length]}</span>
              <span className="font-semibold text-gray-900">Time {idx + 1}</span>
              <span className="text-sm text-gray-500">({time.jogadores.length} jogadores)</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge cor="blue">Média {time.media.toFixed(1)}</Badge>
              <button
                onClick={() => setCompartilharTimeIdx(idx)}
                className="text-gray-400 hover:text-green-600 transition-colors p-1 rounded-lg hover:bg-green-50"
                title={`Compartilhar Time ${idx + 1}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                </svg>
              </button>
            </div>
          </div>

          <ul>
            {time.jogadores.map((j, jIdx) => (
              <li
                key={j.id}
                className={`flex items-center gap-3 px-4 py-2.5 ${
                  jIdx < time.jogadores.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                {j.foto ? (
                  <img src={j.foto} alt={j.nome} className="w-8 h-8 rounded-full object-cover shrink-0" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm shrink-0">
                    👤
                  </div>
                )}
                <span className="flex-1 text-sm text-gray-800">{j.nome}</span>
                <Badge cor="gray">{j.nota.toFixed(1)}</Badge>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* Ações */}
      <div className="flex flex-col gap-2 pb-4">
        <Button
          variante="primary"
          fullWidth
          onClick={() => setCompartilharAberto(true)}
          className="py-3.5 text-base"
        >
          🖼️ Compartilhar imagem
        </Button>
        <div className="flex gap-2">
          <Button variante="secondary" fullWidth onClick={onRessortear}>
            🔀 Ressortear
          </Button>
          <Button variante="secondary" fullWidth onClick={handleCopiarTexto}>
            {copiado ? '✅ Copiado!' : '📲 Copiar texto'}
          </Button>
        </div>
      </div>

      <CompartilharModal
        aberto={compartilharAberto}
        resultado={resultado}
        grupoNome={grupoNome}
        onFechar={() => setCompartilharAberto(false)}
      />

      {compartilharTimeIdx !== null && (
        <CompartilharTimeModal
          aberto={compartilharTimeIdx !== null}
          time={resultado.times[compartilharTimeIdx]}
          indice={compartilharTimeIdx}
          grupoNome={grupoNome}
          onFechar={() => setCompartilharTimeIdx(null)}
        />
      )}
    </div>
  )
}
