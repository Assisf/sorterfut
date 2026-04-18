import type { Jogador, Time, ResultadoSorteio } from '../types'

function media(time: Time): number {
  if (time.jogadores.length === 0) return 0
  return time.jogadores.reduce((s, j) => s + j.nota, 0) / time.jogadores.length
}

function calcularMedias(times: Time[]): number[] {
  return times.map((t) => media(t))
}

function desvioPadrao(medias: number[]): number {
  if (medias.length === 0) return 0
  const avg = medias.reduce((a, b) => a + b, 0) / medias.length
  const variance = medias.reduce((s, m) => s + Math.pow(m - avg, 2), 0) / medias.length
  return Math.sqrt(variance)
}

function copiarTimes(times: Time[]): Time[] {
  return times.map((t) => ({ jogadores: [...t.jogadores], media: t.media }))
}

function recalcularMedias(times: Time[]): Time[] {
  return times.map((t) => ({ ...t, media: media(t) }))
}

function distribuirAleatoriamente(jogadores: Jogador[], numTimes: number): Time[] {
  const embaralhados = [...jogadores].sort(() => Math.random() - 0.5)
  const times: Time[] = Array.from({ length: numTimes }, () => ({ jogadores: [], media: 0 }))
  embaralhados.forEach((j, i) => {
    times[i % numTimes].jogadores.push(j)
  })
  return recalcularMedias(times)
}

function hillClimbing(times: Time[]): Time[] {
  let melhorado = true
  let atual = copiarTimes(times)

  while (melhorado) {
    melhorado = false
    const desvioAtual = desvioPadrao(calcularMedias(atual))

    outer: for (let a = 0; a < atual.length; a++) {
      for (let b = a + 1; b < atual.length; b++) {
        for (let i = 0; i < atual[a].jogadores.length; i++) {
          for (let j = 0; j < atual[b].jogadores.length; j++) {
            const candidato = copiarTimes(atual)
            // troca jogador i do time a com jogador j do time b
            const temp = candidato[a].jogadores[i]
            candidato[a].jogadores[i] = candidato[b].jogadores[j]
            candidato[b].jogadores[j] = temp
            const candidatoRecalc = recalcularMedias(candidato)
            const desvioCandidato = desvioPadrao(calcularMedias(candidatoRecalc))

            if (desvioCandidato < desvioAtual - 1e-9) {
              atual = candidatoRecalc
              melhorado = true
              break outer
            }
          }
        }
      }
    }
  }

  return atual
}

function perturbar(times: Time[], numTrocas: number): Time[] {
  const resultado = copiarTimes(times)

  for (let k = 0; k < numTrocas; k++) {
    const a = Math.floor(Math.random() * resultado.length)
    let b = Math.floor(Math.random() * resultado.length)
    while (b === a) b = Math.floor(Math.random() * resultado.length)

    if (resultado[a].jogadores.length === 0 || resultado[b].jogadores.length === 0) continue

    const i = Math.floor(Math.random() * resultado[a].jogadores.length)
    const j = Math.floor(Math.random() * resultado[b].jogadores.length)
    const temp = resultado[a].jogadores[i]
    resultado[a].jogadores[i] = resultado[b].jogadores[j]
    resultado[b].jogadores[j] = temp
  }

  return recalcularMedias(resultado)
}

export function sortear(jogadores: Jogador[], numTimes: number): ResultadoSorteio {
  const MAX_ITERACOES = 200
  const MAX_MS = 300
  const NUM_PERTURBACOES = 3

  const inicio = Date.now()
  let melhor = hillClimbing(distribuirAleatoriamente(jogadores, numTimes))
  let melhorDesvio = desvioPadrao(calcularMedias(melhor))

  for (let iter = 0; iter < MAX_ITERACOES; iter++) {
    if (Date.now() - inicio >= MAX_MS) break

    const perturbado = perturbar(melhor, NUM_PERTURBACOES)
    const candidato = hillClimbing(perturbado)
    const desvio = desvioPadrao(calcularMedias(candidato))

    if (desvio < melhorDesvio - 1e-9) {
      melhor = candidato
      melhorDesvio = desvio
    }
  }

  const medias = calcularMedias(melhor)
  const diferencaMaxMin = Math.max(...medias) - Math.min(...medias)

  return {
    times: melhor,
    desvio: melhorDesvio,
    diferencaMaxMin,
  }
}

export function formatarParaWhatsApp(resultado: ResultadoSorteio): string {
  const linhas: string[] = ['⚽ *TIMES SORTEADOS* ⚽', '']

  const emojis = ['🔵', '🔴', '🟢', '🟡', '🟠', '🟣', '⚫', '⚪']

  resultado.times.forEach((time, idx) => {
    const emoji = emojis[idx % emojis.length]
    linhas.push(`${emoji} *Time ${idx + 1}* — Média: ${time.media.toFixed(1)}`)
    time.jogadores.forEach((j) => {
      linhas.push(`  • ${j.nome} (${j.nota.toFixed(1)})`)
    })
    linhas.push('')
  })

  linhas.push(
    `📊 Desequilíbrio: ${resultado.diferencaMaxMin.toFixed(2)} pts entre o melhor e o pior time`
  )

  return linhas.join('\n')
}
