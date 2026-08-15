# Catálogo Interativo Mobile com Listagem de Produtos por Categoria

Aplicativo mobile desenvolvido em **React Native (Expo)** para a disciplina de Programação
Mobile — Engenharia da Computação (UniFECAF, EAD). O app consome a API pública
[DummyJSON](https://dummyjson.com) para exibir produtos organizados por categoria
(masculino/feminino), com fluxo de login simulado, listagem, detalhes do produto e logout.

**Autor:** José João Santos Júnior

---

## Funcionalidades

- **Login simulado** — validação de campos (usuário e senha), sessão gerenciada via Redux Toolkit.
- **Listagem de produtos por categoria** — tabs de gênero (Masculino/Feminino) e filtro de
  subcategoria dentro de cada tab, consumindo `GET /products/category/{categoria}`.
- **Detalhes do produto** — nome, descrição, preço, desconto e galeria de imagens, consumindo
  `GET /products/{id}`.
- **Logout funcional** — encerra a sessão e retorna à tela de login.

## Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| [React Native](https://reactnative.dev/) + [Expo](https://expo.dev/) | Base do aplicativo mobile |
| TypeScript | Tipagem estática |
| [Axios](https://axios-http.com/) | Consumo da API DummyJSON |
| [Redux Toolkit](https://redux-toolkit.js.org/) | Estado de sessão do usuário (login/logout) |
| [React Navigation](https://reactnavigation.org/) | Stack Navigator + Bottom Tabs |

## Estrutura de pastas

```
aplicativo/
├── App.tsx                      # ponto de entrada — Redux + Navigation
├── src/
│   ├── screens/
│   │   ├── LoginScreen.tsx
│   │   ├── ProductListScreen.tsx
│   │   └── ProductDetailScreen.tsx
│   ├── components/
│   │   ├── ProductCard.tsx
│   │   ├── CategoryTab.tsx
│   │   └── LoadingSpinner.tsx
│   ├── services/
│   │   └── api.ts               # instância Axios + chamadas à DummyJSON
│   ├── navigation/
│   │   ├── AppNavigator.tsx     # Stack (Login/Main) + Bottom Tabs (Masculino/Feminino)
│   │   └── types.ts
│   ├── store/
│   │   ├── store.ts
│   │   └── slices/authSlice.ts  # sessão do usuário (Redux Toolkit)
│   ├── types/
│   │   └── product.ts           # tipos do produto e mapa de categorias por gênero
│   └── hooks/
│       └── useProducts.ts       # fetch de produtos com loading/erro
└── docs/
    └── prints/                  # capturas de tela para o PDF de entrega
```

## Categorias consumidas (DummyJSON)

- **Masculino:** `mens-shirts`, `mens-shoes`, `mens-watches`
- **Feminino:** `womens-bags`, `womens-dresses`, `womens-jewellery`, `womens-shoes`, `womens-watches`

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- App **Expo Go** instalado no celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)) — ou um emulador Android configurado via [Android Studio](https://developer.android.com/studio)

### Instalação

```bash
git clone <url-do-repositorio>
cd aplicativo
npm install
```

### Rodando o projeto

```bash
npx expo start
```

- **No celular:** escaneie o QR code exibido no terminal com o app Expo Go.
- **No emulador Android:** com o emulador aberto, pressione `a` no terminal do Metro Bundler.

## Capturas de tela

As capturas de tela do aplicativo em funcionamento estão em [`docs/prints`](docs/prints).

## Escopo

Este projeto é acadêmico e não implementa formulário de cadastro, edição ou exclusão de
produtos, nem persistência real de dados — apenas consumo de API pública para fins de estudo
de componentização, navegação e gerenciamento de estado em React Native.
