# BFF Dashboard

Projeto de estudo em `Next.js 16`, `React 19`, `TypeScript` e `Tailwind CSS 4` para demonstrar uma arquitetura simples de BFF (Backend for Frontend).

A aplicação expõe um endpoint interno que agrega dados de saldo, limite e transações, e renderiza essas informações em uma interface web com accordions.

## Objetivo

O foco deste projeto é mostrar uma separação clara entre:

- camada de apresentação
- camada de consumo no cliente
- camada de API/BFF
- camada de serviço e agregação de dados

Na prática, a UI não conversa direto com múltiplas fontes. Ela chama apenas `/api/dashboard`, e o BFF monta a resposta consolidada.

## Tecnologias

- `Next.js 16.2.0`
- `React 19.2.4`
- `TypeScript 5`
- `Tailwind CSS 4`
- `ESLint 9`

## Como rodar o projeto

Instale as dependências:

```bash
npm install
```

Suba o ambiente de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível em:

```bash
http://localhost:3000
```

## Scripts disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera a build de produção
- `npm run start`: sobe a aplicação em modo produção
- `npm run lint`: executa o lint do projeto

## Fluxo da aplicação

O fluxo principal funciona assim:

1. A página inicial renderiza o componente `Home`.
2. O hook `useDashboard` faz uma chamada para `/api/dashboard`.
3. A rota `app/api/dashboard/route.ts` delega a requisição para o controller.
4. O controller chama o `dashboardService`.
5. O service agrega os dados de saldo, limite e transações em paralelo.
6. Os clients leem os dados mockados e retornam um payload consolidado para a UI.

## Estrutura de pastas

```text
app/
|- api/dashboard/route.ts             # endpoint BFF
|- clients/                           # acesso a fontes de dados
|- components/dashboard/              # componentes visuais reutilizáveis
|- hooks/useDashboard.ts              # regra de consumo da dashboard no client
|- lib/mocks.ts                       # dados simulados
|- pages/dashboard/DashboardView.tsx  # layout da dashboard
|- pages/index.tsx                    # composição da página inicial
|- server/controllers/                # controllers do BFF
|- services/dashboardService.ts       # agregação de dados
|- types/dashboard.ts                 # tipagens do domínio
|- page.tsx                           # entrada da rota principal
```

## Separação de responsabilidades

### UI

- [app/pages/dashboard/DashboardView.tsx](./app/pages/dashboard/DashboardView.tsx): renderiza a tela
- [app/components/dashboard/Accordion.tsx](./app/components/dashboard/Accordion.tsx): componente visual reutilizável

### Client-side state

- [app/hooks/useDashboard.ts](./app/hooks/useDashboard.ts): centraliza loading, erro e busca dos dados

### BFF

- [app/api/dashboard/route.ts](./app/api/dashboard/route.ts): endpoint HTTP interno
- [app/server/controllers/dashboardController.ts](./app/server/controllers/dashboardController.ts): controller da dashboard
- [app/services/dashboardService.ts](./app/services/dashboardService.ts): coordena a agregação dos dados

### Fontes de dados

- [app/clients/clientBalance.ts](./app/clients/clientBalance.ts)
- [app/clients/clientLimit.ts](./app/clients/clientLimit.ts)
- [app/clients/clientTransactions.ts](./app/clients/clientTransactions.ts)
- [app/lib/mocks.ts](./app/lib/mocks.ts)

## Endpoint disponível

### `GET /api/dashboard`

Retorna um objeto com o formato:

```json
{
  "balance": 2500,
  "limit": 1000,
  "transactions": [
    {
      "id": 1,
      "descricao": "Mercado",
      "valor": -200
    },
    {
      "id": 2,
      "descricao": "Salário",
      "valor": 3000
    }
  ]
}
```

## Interface atual

A dashboard apresenta:

- accordion de saldo
- accordion de limite
- accordion de transações
- estados de loading e erro
- layout clean com Tailwind CSS

## Próximos passos sugeridos

- substituir mocks por APIs reais
- adicionar testes para service, controller e hook
- incluir tratamento de estados vazios
- adicionar formatação visual para entradas e saídas nas transações
- documentar contratos das fontes externas

## Observações

Este projeto usa dados mockados para facilitar a demonstração da arquitetura BFF sem depender de integrações externas.
