# CLAUDE.md — Contexto do Projeto

> Este arquivo é lido automaticamente pelo Claude Code ao abrir esta pasta no VS Code.
> Ele define escopo, estrutura e limites de atuação. Leia antes de qualquer alteração.

## 1. Identidade do projeto

**Nome:** Catálogo Interativo Mobile com Listagem de Produtos por Categoria
**Contexto:** Trabalho final da disciplina Programação Mobile — Engenharia da Computação, UniFECAF (EAD)
**Autor:** José João Santos Júnior

Este é um **projeto acadêmico isolado**. Ele NÃO tem relação com nenhum outro projeto,
repositório ou sistema que exista na máquina do usuário (incluindo SynerEduc, o polo
UniFECAF/Colégio Conexão Maranhense, personal-agent-system, md-bank-agents,
syneduc-agent-suite ou qualquer outro).

## 2. Regras de isolamento (IMPORTANTE)

- **Escopo de arquivos:** trabalhe exclusivamente dentro da pasta raiz deste projeto e suas
  subpastas. Nunca leia, edite, referencie ou importe arquivos de fora desta árvore de
  diretórios, mesmo que projetos semelhantes existam em outras pastas da máquina.
- **Sem reuso de código de outros projetos:** não copie, adapte ou "se inspire" em padrões,
  componentes, configs ou nomes de arquivos de outros repositórios do usuário. Mesmo que o
  usuário mencione outro projeto (ex: SynerEduc) em conversa, isso é só contexto de fundo —
  não é para puxar dependências, imports ou arquivos de lá.
- **Sem menções cruzadas na documentação/código:** comentários, README, nomes de variáveis e
  commits devem se referir apenas a este projeto acadêmico. Não mencionar SynerEduc, Colégio
  Conexão Maranhense, ou qualquer outro sistema do usuário no conteúdo do repositório.
- **Dependências:** instalar apenas o que está listado na seção 5. Não adicionar bibliotecas
  "porque outro projeto usa" — cada dependência nova deve se justificar pelos requisitos
  deste trabalho.
- **Git:** este projeto deve ter seu próprio repositório Git, independente. Nunca fazer commit,
  push ou qualquer operação Git que afete outro repositório na máquina.

## 3. Objetivo funcional

App em React Native (Expo) que lista produtos por categoria (masculina/feminina), consumindo
a API real `https://dummyjson.com/products/category/{categoria}` via Axios, com navegação
para tela de detalhes (`https://dummyjson.com/products/{id}`).

**Fluxo:** Login (simulado) → Lista de Produtos com Tabs (masc/fem) → Detalhes do Produto → Logout.

**Fora de escopo (não implementar):** formulário de adicionar produto, edição de produto,
exclusão de produto, persistência real de dados, backend próprio.

## 4. Estrutura de pastas

```
catalogo-mobile-unifecaf/
├── CLAUDE.md                    # este arquivo
├── README.md                    # instruções de execução, prints, tecnologias
├── app.json                     # config do Expo
├── package.json
├── tsconfig.json
├── .env.example                 # nunca commitar .env real
├── .gitignore
├── assets/
│   └── images/
├── docs/
│   └── prints/                  # capturas de tela para o PDF de entrega
└── src/
    ├── screens/
    │   ├── LoginScreen.tsx
    │   ├── ProductListScreen.tsx    # tabs masculino/feminino
    │   └── ProductDetailScreen.tsx
    ├── components/
    │   ├── ProductCard.tsx
    │   ├── CategoryTab.tsx
    │   └── LoadingSpinner.tsx
    ├── services/
    │   └── api.ts                # instância Axios + chamadas DummyJSON
    ├── navigation/
    │   └── AppNavigator.tsx      # stack + tabs
    ├── store/                    # se usar Redux Toolkit
    │   ├── store.ts
    │   └── slices/
    │       └── authSlice.ts
    ├── types/
    │   └── product.ts            # tipos TS do produto/categoria
    └── hooks/
        └── useProducts.ts
```

## 5. Stack técnica permitida

- React Native + Expo (SDK mais recente estável)
- TypeScript
- Axios
- Redux Toolkit (opcional — usar apenas para estado de sessão do usuário)
- React Navigation ou Expo Router (navegação)

Não adicionar UI kits externos, ORMs, backends, ou bibliotecas de estado além das listadas
sem necessidade explícita ligada a um requisito.

## 6. Padrões de código

- Componentização: nenhuma tela deve ter lógica de UI duplicada — extrair para `src/components`.
- Estilo: `StyleSheet.create()` sempre, nunca estilo inline solto.
- Requisições HTTP centralizadas em `src/services/api.ts`, nunca `axios.get()` direto dentro
  de uma tela.
- Estados de loading/erro devem ser tratados explicitamente em toda tela que consome API.
- Nomenclatura em inglês para código (variáveis, funções, arquivos), comentários podem ser
  em português.

## 7. Requisitos funcionais de referência

RF01–RF10 e RNF01–RNF06 estão detalhados no documento acadêmico do trabalho
(`Trabalho_Final_Mobile.docx`, entregue separadamente). Consulte-o para justificativas —
este CLAUDE.md cobre apenas o necessário para orientar implementação.

## 8. Comandos úteis

```bash
npx create-expo-app . --template blank-typescript   # scaffold inicial
npx expo start                                       # rodar em dev
npx expo start --clear                                # limpar cache do Metro
eas build --platform android --profile preview        # build de teste (se necessário)
```
