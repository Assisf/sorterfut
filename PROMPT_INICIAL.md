# Team Sorter — App de sorteio de times de futebol/futsal

## Contexto do projeto
Estou construindo um app mobile-first chamado **Team Sorter** para sorteio equilibrado de times de futebol e futsal. É um projeto pessoal para uso em peladas e torneios.

## Stack escolhida
- React + TypeScript (Vite)
- Tailwind CSS para estilo
- SQLite via better-sqlite3 (ou localStorage como fallback web)
- Sem backend por enquanto — tudo local

Se achar uma stack melhor para esse caso de uso, justifique antes de propor.

---

## Entidades de dados

### Grupo
- id: string (uuid)
- nome: string (obrigatório)
- criadoEm: Date

### Jogador
- id: string (uuid)
- grupoId: string (FK)
- nome: string (obrigatório)
- nota: number (obrigatório — float de 1 casa decimal, entre 1.0 e 10.0, ex: 4.3, 7.8)
- foto?: string (base64 ou url — opcional)
- criadoEm: Date

---

## Funcionalidades — Fase 1

### 1. Grupos
- Listar todos os grupos criados
- Criar novo grupo (só nome)
- Editar nome do grupo
- Excluir grupo (com confirmação — apaga jogadores junto)
- Entrar num grupo para ver seus jogadores

### 2. Jogadores (dentro de um grupo)
- Listar jogadores do grupo com nome e nota
- Criar jogador manualmente (nome + nota + foto opcional)
- Editar jogador
- Excluir jogador (com confirmação)
- **Importar jogadores via CSV ou JSON:**
  - CSV: colunas `nome` e `nota` (separadas por vírgula ou ponto-e-vírgula)
  - JSON: array de objetos `[{"nome": "João", "nota": 7.5}, ...]`
  - Mostrar preview antes de confirmar a importação
  - Reportar linhas com erro (nota inválida, nome vazio)

### 3. Sorteio de times
- Selecionar quais jogadores estarão presentes (checkbox por jogador)
- Definir o número de times (mínimo 2)
- Botão "Sortear"

### Algoritmo de sorteio — Iterated Local Search (ILS)

Implemente em `src/lib/sorteio.ts` como uma função pura e testável:

```typescript
sortear(jogadores: Jogador[], numTimes: number): Time[]
```

**Função objetivo:** minimizar o desvio padrão das médias de notas entre os times.
Quanto menor o desvio, mais equilibrado o sorteio.

**Fluxo do algoritmo:**

1. **Solução inicial:** distribui jogadores aleatoriamente entre os times
2. **Hill Climbing local:**
   - Tenta todas as trocas de pares de jogadores entre times diferentes
   - Aceita a troca se reduzir o desvio padrão das médias
   - Repete até não haver nenhuma troca que melhore (ótimo local)
3. **Perturbação (ILS):**
   - Aplica N trocas aleatórias na melhor solução encontrada (sai do ótimo local)
   - Roda o Hill Climbing novamente a partir desse ponto
4. **Critério de parada:** 200 iterações ou 300ms — o que vier primeiro
5. **Resultado:** melhor solução encontrada ao longo de todas as iterações

**Parâmetros sugeridos:**
- Perturbação: 3 trocas aleatórias por iteração
- Tempo máximo: 300ms (imperceptível para o usuário)

**Exibição do resultado:**
- Cada time com lista de jogadores, nota individual e média do time
- Badge de desequilíbrio: diferença entre o time mais forte e o mais fraco
- Botão "Ressortear" (roda o algoritmo novamente — nova semente aleatória)
- Botão "Copiar para WhatsApp" (texto formatado com emojis)

---

## UX e regras de negócio
- Validação da nota: apenas float com 1 casa decimal entre 1.0 e 10.0
- Mínimo de jogadores para sortear: (número de times × 1) — pelo menos 1 por time
- Se sobrar jogadores (não divisível pelo nº de times), distribuir os extras um por time até acabar
- App deve funcionar bem no celular (mobile-first)
- Sem autenticação — dados locais do dispositivo

---

## O que quero que você faça agora
1. Crie o arquivo `CLAUDE.md` na raiz com um resumo das decisões de arquitetura e estrutura de pastas
2. Configure o projeto com Vite + React + TypeScript + Tailwind
3. Defina a camada de dados (tipos TypeScript + persistência localStorage)
4. Implemente as telas nesta ordem:
   a. Lista de grupos + criar grupo
   b. Dentro do grupo: lista de jogadores + criar/editar/excluir
   c. Importação CSV/JSON
   d. Tela de sorteio (seleção + resultado)

**Antes de começar a codar**, me mostre a estrutura de pastas que você vai usar e confirme se entendeu todos os requisitos.