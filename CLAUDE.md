# Team Sorter — CLAUDE.md

## Visão geral
App mobile-first para sorteio equilibrado de times de futebol/futsal. Dados 100% locais (localStorage). Sem backend, sem autenticação.

## Stack
- React + TypeScript (Vite)
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- uuid para geração de IDs
- Sem react-router — navegação via state em `App.tsx`

## Estrutura de pastas
```
src/
├── types/index.ts          # Grupo, Jogador, Time, ResultadoSorteio, Pagina
├── lib/
│   ├── storage.ts          # CRUD localStorage (grupos + jogadores)
│   ├── sorteio.ts          # Algoritmo ILS puro e testável
│   └── importacao.ts       # Parser CSV e JSON com validação
├── hooks/
│   ├── useGrupos.ts        # Estado + operações de grupos
│   └── useJogadores.ts     # Estado + operações de jogadores
├── components/
│   ├── ui/                 # Button, Input, Modal, Badge
│   ├── grupos/             # FormGrupo, ListaGrupos
│   ├── jogadores/          # FormJogador, ListaJogadores, ImportacaoJogadores
│   └── sorteio/            # SelecaoJogadores, ResultadoSorteio
└── pages/
    ├── GruposPage.tsx
    ├── JogadoresPage.tsx
    └── SorteioPage.tsx
```

## Decisões de arquitetura

### Navegação
`App.tsx` mantém `pagina: Pagina` e `historico: Pagina[]`. Sem react-router — suficiente para 3 telas lineares. Tipo `Pagina` discriminado por `nome`.

### Persistência
`src/lib/storage.ts` encapsula todo o acesso ao localStorage. Chaves: `teamsorter:grupos` e `teamsorter:jogadores`. Excluir grupo faz cascade nos jogadores.

### Algoritmo de sorteio (ILS)
Arquivo: `src/lib/sorteio.ts` — função pura `sortear(jogadores, numTimes): ResultadoSorteio`.
- Função objetivo: minimizar desvio padrão das médias dos times
- Fluxo: solução inicial aleatória → Hill Climbing → perturbação (3 trocas) → repete
- Critério de parada: 200 iterações ou 300ms
- Extras que sobram (não divisível por numTimes) distribuídos 1 por time

### Validação de nota
Float com 1 casa decimal, entre 1.0 e 10.0. Aceita vírgula como separador decimal. Arredondamento: `Math.round(n * 10) / 10`.

### Importação
`src/lib/importacao.ts` — funções puras `parsearCSV` e `parsearJSON`.
- CSV: detecta separador (`,` ou `;`), pula cabeçalho opcional
- JSON: array de `{nome, nota}`
- Retorna `{validas, erros}` — erros têm linha, conteúdo e motivo

## Comandos úteis
```bash
npm run dev      # dev server
npm run build    # build de produção
npm run preview  # preview do build
```
