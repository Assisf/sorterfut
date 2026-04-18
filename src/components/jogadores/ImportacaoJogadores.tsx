import { useState, useRef } from 'react'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { parsearCSV, parsearJSON } from '../../lib/importacao'
import type { LinhaImportada, ResultadoImportacao } from '../../lib/importacao'

interface Props {
  aberto: boolean
  onImportar: (jogadores: LinhaImportada[]) => void
  onFechar: () => void
}

type Aba = 'csv' | 'json'

export function ImportacaoJogadores({ aberto, onImportar, onFechar }: Props) {
  const [aba, setAba] = useState<Aba>('csv')
  const [texto, setTexto] = useState('')
  const [resultado, setResultado] = useState<ResultadoImportacao | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  function handleTextoChange(t: string) {
    setTexto(t)
    setResultado(null)
  }

  function handleArquivo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const conteudo = ev.target?.result as string
      setTexto(conteudo)
      setResultado(null)
    }
    reader.readAsText(file)
  }

  function handleParsear() {
    if (!texto.trim()) return
    const r = aba === 'csv' ? parsearCSV(texto) : parsearJSON(texto)
    setResultado(r)
  }

  function handleConfirmar() {
    if (!resultado || resultado.validas.length === 0) return
    onImportar(resultado.validas)
    handleFechar()
  }

  function handleFechar() {
    setTexto('')
    setResultado(null)
    onFechar()
  }

  const placeholder =
    aba === 'csv'
      ? 'João Silva,7.5\nMaria Santos,8.0\nPedro Alves,6.3'
      : '[{"nome": "João Silva", "nota": 7.5},\n {"nome": "Maria Santos", "nota": 8.0}]'

  return (
    <Modal aberto={aberto} titulo="Importar jogadores" onFechar={handleFechar} largura="lg">
      <div className="flex flex-col gap-4">
        {/* Abas */}
        <div className="flex rounded-xl border border-gray-200 overflow-hidden">
          {(['csv', 'json'] as Aba[]).map((a) => (
            <button
              key={a}
              onClick={() => {
                setAba(a)
                setTexto('')
                setResultado(null)
              }}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                aba === a ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {a.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Dica de formato */}
        <div className="bg-gray-50 rounded-xl px-3 py-2 text-xs text-gray-500">
          {aba === 'csv' ? (
            <>
              Colunas: <code className="font-mono bg-gray-200 px-1 rounded">nome,nota</code> — separadas por
              vírgula ou ponto-e-vírgula. Cabeçalho opcional.
            </>
          ) : (
            <>
              Array JSON: <code className="font-mono bg-gray-200 px-1 rounded">{`[{"nome": "...", "nota": 7.5}]`}</code>
            </>
          )}
        </div>

        {/* Textarea */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Cole o conteúdo ou</label>
            <label className="text-sm text-green-700 font-medium cursor-pointer hover:text-green-800">
              carregar arquivo
              <input
                ref={fileRef}
                type="file"
                accept={aba === 'csv' ? '.csv,.txt' : '.json,.txt'}
                className="hidden"
                onChange={handleArquivo}
              />
            </label>
          </div>
          <textarea
            value={texto}
            onChange={(e) => handleTextoChange(e.target.value)}
            placeholder={placeholder}
            rows={6}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Botão parsear */}
        {!resultado && (
          <Button variante="secondary" onClick={handleParsear} disabled={!texto.trim()}>
            Verificar
          </Button>
        )}

        {/* Preview do resultado */}
        {resultado && (
          <div className="flex flex-col gap-3">
            {resultado.validas.length > 0 && (
              <div className="bg-green-50 rounded-xl border border-green-200 px-3 py-2">
                <p className="text-sm font-medium text-green-800 mb-2">
                  ✅ {resultado.validas.length} jogador(es) válido(s)
                </p>
                <ul className="flex flex-col gap-0.5 max-h-32 overflow-y-auto">
                  {resultado.validas.map((v, i) => (
                    <li key={i} className="text-xs text-green-700 flex justify-between">
                      <span>{v.nome}</span>
                      <span className="font-medium">{v.nota.toFixed(1)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {resultado.erros.length > 0 && (
              <div className="bg-red-50 rounded-xl border border-red-200 px-3 py-2">
                <p className="text-sm font-medium text-red-800 mb-2">
                  ⚠️ {resultado.erros.length} linha(s) com erro
                </p>
                <ul className="flex flex-col gap-1 max-h-28 overflow-y-auto">
                  {resultado.erros.map((e, i) => (
                    <li key={i} className="text-xs text-red-700">
                      {e.linha > 0 && <span className="font-medium">Linha {e.linha}: </span>}
                      {e.motivo}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-2 justify-end">
          <Button variante="ghost" onClick={handleFechar}>
            Cancelar
          </Button>
          {resultado && resultado.validas.length > 0 && (
            <Button variante="primary" onClick={handleConfirmar}>
              Importar {resultado.validas.length} jogador(es)
            </Button>
          )}
        </div>
      </div>
    </Modal>
  )
}
