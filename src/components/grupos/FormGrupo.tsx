import { useState, useEffect, useRef } from 'react'
import { Modal } from '../ui/Modal'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import type { Grupo } from '../../types'

interface Props {
  aberto: boolean
  grupoEmEdicao?: Grupo | null
  onSalvar: (nome: string) => void
  onFechar: () => void
}

export function FormGrupo({ aberto, grupoEmEdicao, onSalvar, onFechar }: Props) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (aberto) {
      setNome(grupoEmEdicao?.nome ?? '')
      setErro('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [aberto, grupoEmEdicao])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!nome.trim()) {
      setErro('Nome é obrigatório')
      return
    }
    onSalvar(nome.trim())
    onFechar()
  }

  return (
    <Modal
      aberto={aberto}
      titulo={grupoEmEdicao ? 'Editar grupo' : 'Novo grupo'}
      onFechar={onFechar}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          ref={inputRef}
          label="Nome do grupo"
          placeholder="Ex: Pelada da quinta"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value)
            setErro('')
          }}
          erro={erro}
          autoComplete="off"
        />
        <div className="flex gap-2 justify-end">
          <Button type="button" variante="ghost" onClick={onFechar}>
            Cancelar
          </Button>
          <Button type="submit" variante="primary">
            {grupoEmEdicao ? 'Salvar' : 'Criar'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
