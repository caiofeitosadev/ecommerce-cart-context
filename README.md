# 🛒 Shopping Cart - React Context API & TypeScript

Este projeto é uma aplicação de E-commerce simplificada, desenvolvida para praticar conceitos avançados de React, focado no gerenciamento de estado global com **Context API**, tipagem com **TypeScript** e consumo de API simulada com **JSON Server**.

## 🚀 Tecnologias

- **[React](https://react.dev/)**
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Vite](https://vitejs.dev/)**
- **Context API** (Gerenciamento de Estado)
- **[JSON Server](https://github.com/typicode/json-server)** (Mock API)
- **Axios** (Requisições HTTP)

## ✨ Funcionalidades

- **Catálogo**: Listagem de produtos vindos do `db.json`.
- **Carrinho Global**: Adicionar e remover itens do carrinho de qualquer lugar da aplicação.
- **Gestão de Quantidade**: Alterar a quantidade de itens no carrinho.
- **Cálculos Automáticos**: Subtotal por item e valor total da compra.
- **Persistência**: (Opcional - caso tenha implementado) Salvar carrinho no LocalStorage.

## 📂 Estrutura do Projeto

A estrutura foi organizada para separar responsabilidades e facilitar a escalabilidade:

```bash
src/
├── 📂 assets/          # Imagens e estilos globais
├── 📂 components/      # Componentes reutilizáveis
├── 📂 contexts/        # Lógica do Context API
│   ├── ⚛️ CartContext.tsx
│   └── ⚛️ CartProvider.tsx
├── 📂 pages/           # Páginas da aplicação
│   ├── 📂 cart/        # Página do Carrinho
│   ├── 📂 home/        # Página Inicial (Listagem)
│   └── 📂 product/     # Detalhes do Produto
├── 📂 services/        # Configuração de API
│   └── 📄 api.ts       # Instância do Axios/Fetch
├── 📄 App.tsx          # Componente Raiz
├── 📄 main.tsx         # Entry Point
└── ...
```

## 🔧 Como Rodar o Projeto

Siga os passos abaixo para executar o projeto em sua máquina local.

- **Instalação**:
  Clone este repositório e instale as dependências:

```bash
# Instalar dependências
npm install
```

- **Iniciar o "Backend" (JSON Server)**:
  O projeto depende de uma API fake para buscar os produtos. Utilize o arquivo db.json presente na raiz:

```bash
# Execute em um terminal separado
npx json-server db.json --watch --port 3000
```

- **Iniciar o Frontend**:
  Agora execute a aplicação React:

```bash
npm run dev
```

Acesse a aplicação em http://localhost:5173 (ou a porta indicada no seu terminal).

## 📚 Aprendizados

O principal objetivo deste projeto foi solidificar os conhecimentos em:

- Criação e consumo de contextos com createContext e useContext.
- Definição de interfaces e tipos no TypeScript para estados complexos (Carrinho de compras).
- Organização de arquitetura de pastas em projetos React.
- Fluxo de dados assíncronos simulando um cenário real de API.
