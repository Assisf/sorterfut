export interface LinhaImportada {
  nome: string
  nota: number
}

export interface ResultadoImportacao {
  validas: LinhaImportada[]
  erros: { linha: number; conteudo: string; motivo: string }[]
}

function validarNota(valor: string): number | null {
  const n = parseFloat(valor.replace(',', '.'))
  if (isNaN(n)) return null
  // arredonda para 1 casa decimal
  const arredondado = Math.round(n * 10) / 10
  if (arredondado < 1.0 || arredondado > 10.0) return null
  return arredondado
}

export function parsearCSV(texto: string): ResultadoImportacao {
  const validas: LinhaImportada[] = []
  const erros: ResultadoImportacao['erros'] = []

  const linhas = texto.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0)

  // detecta separador
  const sep = linhas[0]?.includes(';') ? ';' : ','

  // pula cabeçalho se tiver "nome" e "nota"
  let inicio = 0
  if (linhas[0]) {
    const cols = linhas[0].toLowerCase().split(sep).map((c) => c.trim())
    if (cols.includes('nome') && cols.includes('nota')) {
      inicio = 1
    }
  }

  for (let i = inicio; i < linhas.length; i++) {
    const linha = linhas[i]
    const partes = linha.split(sep).map((p) => p.trim())

    if (partes.length < 2) {
      erros.push({ linha: i + 1, conteudo: linha, motivo: 'Formato inválido — esperado: nome,nota' })
      continue
    }

    const nome = partes[0]
    const notaStr = partes[1]

    if (!nome) {
      erros.push({ linha: i + 1, conteudo: linha, motivo: 'Nome vazio' })
      continue
    }

    const nota = validarNota(notaStr)
    if (nota === null) {
      erros.push({
        linha: i + 1,
        conteudo: linha,
        motivo: `Nota inválida: "${notaStr}" (deve ser número entre 1.0 e 10.0)`,
      })
      continue
    }

    validas.push({ nome, nota })
  }

  return { validas, erros }
}

export function parsearJSON(texto: string): ResultadoImportacao {
  const validas: LinhaImportada[] = []
  const erros: ResultadoImportacao['erros'] = []

  let parsed: unknown
  try {
    parsed = JSON.parse(texto)
  } catch {
    return {
      validas: [],
      erros: [{ linha: 0, conteudo: '', motivo: 'JSON inválido — verifique a sintaxe' }],
    }
  }

  if (!Array.isArray(parsed)) {
    return {
      validas: [],
      erros: [{ linha: 0, conteudo: '', motivo: 'JSON deve ser um array de objetos' }],
    }
  }

  parsed.forEach((item, i) => {
    const num = i + 1
    if (typeof item !== 'object' || item === null) {
      erros.push({ linha: num, conteudo: String(item), motivo: 'Item não é um objeto' })
      return
    }

    const obj = item as Record<string, unknown>
    const nome = typeof obj.nome === 'string' ? obj.nome.trim() : ''

    if (!nome) {
      erros.push({ linha: num, conteudo: JSON.stringify(item), motivo: 'Campo "nome" vazio ou ausente' })
      return
    }

    const notaRaw = obj.nota
    const nota = validarNota(String(notaRaw))
    if (nota === null) {
      erros.push({
        linha: num,
        conteudo: JSON.stringify(item),
        motivo: `Campo "nota" inválido: ${notaRaw} (deve ser número entre 1.0 e 10.0)`,
      })
      return
    }

    validas.push({ nome, nota })
  })

  return { validas, erros }
}
