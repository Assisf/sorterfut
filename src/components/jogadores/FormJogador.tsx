import { useState, useEffect, useRef } from 'react'
import { Modal } from '../ui/Modal'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import type { Jogador } from '../../types'

interface Props {
  aberto: boolean
  jogadorEmEdicao?: Jogador | null
  onSalvar: (nome: string, nota: number, foto?: string) => void
  onFechar: () => void
}

function validarNota(valor: string): string {
  if (!valor) return 'Nota é obrigatória'
  const n = parseFloat(valor.replace(',', '.'))
  if (isNaN(n)) return 'Nota deve ser um número'
  const arredondado = Math.round(n * 10) / 10
  if (arredondado < 1.0 || arredondado > 10.0) return 'Nota deve estar entre 1.0 e 10.0'
  return ''
}

export function FormJogador({ aberto, jogadorEmEdicao, onSalvar, onFechar }: Props) {
  const [nome, setNome] = useState('')
  const [nota, setNota] = useState('')
  const [foto, setFoto] = useState<string | undefined>()
  const [erros, setErros] = useState({ nome: '', nota: '' })
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (aberto) {
      setNome(jogadorEmEdicao?.nome ?? '')
      setNota(jogadorEmEdicao ? String(jogadorEmEdicao.nota) : '')
      setFoto(jogadorEmEdicao?.foto)
      setErros({ nome: '', nota: '' })
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [aberto, jogadorEmEdicao])

  function handleFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setFoto(ev.target?.result as string)
    reader.readAsDataURL(file)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const erroNome = !nome.trim() ? 'Nome é obrigatório' : ''
    const erroNota = validarNota(nota)

    if (erroNome || erroNota) {
      setErros({ nome: erroNome, nota: erroNota })
      return
    }

    const notaNum = Math.round(parseFloat(nota.replace(',', '.')) * 10) / 10
    onSalvar(nome.trim(), notaNum, foto)
    onFechar()
  }

  return (
    <Modal
      aberto={aberto}
      titulo={jogadorEmEdicao ? 'Editar jogador' : 'Novo jogador'}
      onFechar={onFechar}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          ref={inputRef}
          label="Nome"
          placeholder="Ex: João Silva"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value)
            setErros((prev) => ({ ...prev, nome: '' }))
          }}
          erro={erros.nome}
          autoComplete="off"
        />
        <Input
          label="Nota (1.0 – 10.0)"
          placeholder="Ex: 7.5"
          value={nota}
          onChange={(e) => {
            setNota(e.target.value)
            setErros((prev) => ({ ...prev, nota: '' }))
          }}
          erro={erros.nota}
          inputMode="decimal"
          autoComplete="off"
        />

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Foto (opcional)</label>
          <div className="flex items-center gap-3">
            {foto && (
              <img src={foto} alt="Foto do jogador" className="w-12 h-12 rounded-full object-cover border border-gray-200" />
            )}
            <label className="cursor-pointer text-sm text-green-700 font-medium hover:text-green-800">
              {foto ? 'Trocar foto' : 'Adicionar foto'}
              <input type="file" accept="image/*" className="hidden" onChange={handleFoto} />
            </label>
            {foto && (
              <button
                type="button"
                onClick={() => setFoto(undefined)}
                className="text-sm text-red-500 hover:text-red-700"
              >
                Remover
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-2 justify-end">
          <Button type="button" variante="ghost" onClick={onFechar}>
            Cancelar
          </Button>
          <Button type="submit" variante="primary">
            {jogadorEmEdicao ? 'Salvar' : 'Criar'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
