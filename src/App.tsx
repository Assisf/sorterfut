import { useState } from 'react'
import type { Pagina } from './types'
import { GruposPage } from './pages/GruposPage'
import { JogadoresPage } from './pages/JogadoresPage'
import { SorteioPage } from './pages/SorteioPage'
import { useJogadores } from './hooks/useJogadores'

function SorteioWrapper({
  grupoId,
  grupoNome,
  onVoltar,
}: {
  grupoId: string
  grupoNome: string
  onNavegar: (p: Pagina) => void
  onVoltar: () => void
}) {
  const { jogadores } = useJogadores(grupoId)
  return (
    <SorteioPage
      grupoNome={grupoNome}
      jogadores={jogadores}
      onVoltar={onVoltar}
    />
  )
}

export default function App() {
  const [pagina, setPagina] = useState<Pagina>({ nome: 'grupos' })
  const [historico, setHistorico] = useState<Pagina[]>([])

  function navegar(destino: Pagina) {
    setHistorico((h) => [...h, pagina])
    setPagina(destino)
  }

  function voltar() {
    const anterior = historico[historico.length - 1]
    if (anterior) {
      setPagina(anterior)
      setHistorico((h) => h.slice(0, -1))
    }
  }

  return (
    <div className="max-w-md mx-auto min-h-svh bg-gray-100 flex flex-col">
      {pagina.nome === 'grupos' && <GruposPage onNavegar={navegar} />}

      {pagina.nome === 'jogadores' && (
        <JogadoresPage
          grupoId={pagina.grupoId}
          grupoNome={pagina.grupoNome}
          onNavegar={navegar}
          onVoltar={voltar}
        />
      )}

      {pagina.nome === 'sorteio' && (
        <SorteioWrapper
          grupoId={pagina.grupoId}
          grupoNome={pagina.grupoNome}
          onNavegar={navegar}
          onVoltar={voltar}
        />
      )}
    </div>
  )
}
