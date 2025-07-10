
#  Zenon Betoneiras: Sistema de Aluguel de Betoneiras

![Banner da Aplicação](frontend/src/images/banner.png)

## 📖 Índice

- [ Zenon Betoneiras: Sistema de Aluguel de Betoneiras](#-beton-locadora-sistema-de-aluguel-de-betoneiras)
  - [ 📖 Índice](#-índice)
  - [ 🎯 Sobre o Projeto](#-sobre-o-projeto)
  - [ ✨ Funcionalidades Principais](#-funcionalidades-principais)
  - [ 🛠️ Tecnologias e Arquitetura](#️-tecnologias-e-arquitetura)
    - [ **Backend**](#-backend)
    - [ **Frontend**](#-frontend)
    - [ **Ambiente de Desenvolvimento**](#-ambiente-de-desenvolvimento)
  - [ 🏗️ Conceitos de Arquitetura Aplicados](#️-conceitos-de-arquitetura-aplicados)
    - [ **Padrão Observer**](#-padrão-observer)
  - [ 🚀 Como Executar o Projeto](#-como-executar-o-projeto)
    - [ **Pré-requisitos**](#-pré-requisitos)
    - [ **1. Clone o Repositório**](#-1-clone-o-repositório)
    - [ **2. Configure o Ambiente Backend**](#-2-configure-o-ambiente-backend)
    - [ **3. Configure o Ambiente Frontend**](#-3-configure-o-ambiente-frontend)
    - [ **4. Execute a Aplicação**](#-4-execute-a-aplicação)
  - [ <caption> Tabela com as principais rotas da API </caption>](#-tabela-com-as-principais-rotas-da-api-)
    - [ **Autenticação e Usuários**](#-autenticação-e-usuários)
    - [ **Betoneiras (Mixers)**](#-betoneiras-mixers)
    - [ **Aluguéis (Rentals)**](#-aluguéis-rentals)
  - [ 📄 Licença](#-licença)

---

## 🎯 Sobre o Projeto

**Zenon Betoneiras** é uma aplicação web full-stack projetada para gerenciar o aluguel de betoneiras. A plataforma atende a dois tipos de perfis: **clientes**, que podem alugar equipamentos, e **administradores**, que gerenciam o inventário, os usuários e os aluguéis.

O sistema foi construído com uma arquitetura moderna, utilizando **Node.js** e **Express** no backend, com o ORM **Prisma** para interagir com um banco de dados **SQLite**. O frontend é uma Single Page Application (SPA) reativa, desenvolvida com **React** e estilizada com **Styled-Components**.

---

## ✨ Funcionalidades Principais

- **Autenticação Segura**: Sistema de login e registro com tokens JWT.
- **Dois Níveis de Acesso**:
  - **Painel do Cliente**: Visualizar catálogo, alugar betoneiras e ver histórico de aluguéis.
  - **Painel Administrativo**: Gerenciamento completo de betoneiras (CRUD), usuários e aluguéis.
- **Catálogo de Equipamentos**: Exibição dos modelos de betoneiras disponíveis.
- **Sistema de Aluguel**: Funcionalidade para selecionar datas e confirmar o aluguel.
- **Design Responsivo**: Interface adaptável para diferentes tamanhos de tela.
- **Atualizações em Tempo Real**: Catálogo de betoneiras e status atualizados instantaneamente via WebSockets.

---

## 🛠️ Tecnologias e Arquitetura

### **Backend**

| Tecnologia | Descrição |
| :--- | :--- |
| **Node.js** | Ambiente de execução JavaScript no servidor. |
| **Express.js** | Framework minimalista para a criação de APIs REST. |
| **Prisma** | ORM de última geração para acesso seguro e intuitivo ao banco de dados. |
| **SQLite** | Banco de dados relacional leve e baseado em arquivo. |
| **JWT (JSON Web Token)** | Para autenticação segura e gerenciamento de sessões. |
| **Socket.IO** | Biblioteca para comunicação bidirecional em tempo real via WebSockets. |

### **Frontend**

| Tecnologia | Descrição |
| :--- | :--- |
| **React** | Biblioteca para a construção de interfaces de usuário reativas. |
| **Vite** | Ferramenta de build moderna para um desenvolvimento frontend rápido. |
| **Styled-Components** | Biblioteca CSS-in-JS para estilização de componentes. |
| **React Router** | Para gerenciamento de rotas e navegação na SPA. |
| **Axios** | Cliente HTTP para comunicação com a API backend. |
| **Socket.IO Client** | Biblioteca cliente para comunicação em tempo real com o backend. |

### **Ambiente de Desenvolvimento**

| Ferramenta | Descrição |
| :--- | :--- |
| **Nix** | Gerenciador de pacotes para criar um ambiente de desenvolvimento declarativo e reprodutível. |

---

## 🏗️ Conceitos de Arquitetura Aplicados

### **Padrão Observer e Comunicação em Tempo Real**

No backend, o projeto implementa o padrão de projeto **Observer** para criar um sistema de eventos desacoplado. O `EventManager` atua como o **Subject** central, gerenciando a inscrição e notificação de observadores.

- **`EventManager` (Subject)**: É a central de eventos do backend. Os serviços (como `RentalService` e `MixerService`) notificam o `EventManager` sobre ocorrências importantes (ex: `RENTAL_CREATED`, `MIXER_UPDATED`). O `EventManager` então se encarrega de:
    - Notificar os **Observadores** internos (como `InventoryObserver`).
    - Transmitir esses eventos para o frontend em tempo real via **Socket.IO**.

- **Observadores (Backend)**: Classes como `InventoryObserver` se inscrevem no `EventManager` para reagir a eventos específicos. Por exemplo, o `InventoryObserver` atualiza o status de uma betoneira no banco de dados quando um aluguel é criado ou atualizado.

- **`SocketContext` (Frontend)**: No frontend, o `SocketContext` gerencia a conexão com o servidor Socket.IO. Ele ouve os eventos emitidos pelo backend e sinaliza aos componentes React (através de um estado de `lastUpdate`) que os dados foram alterados, permitindo que a interface do usuário se atualize em tempo real sem a necessidade de recarregar a página.

---

## 🚀 Como Executar o Projeto

### **Pré-requisitos**

- **Nix**: É necessário ter o [Nix](https://nixos.org/download.html) instalado para carregar o ambiente de desenvolvimento.
- **Node.js** e **npm**: Serão fornecidos pelo ambiente Nix.

### **1. Clone o Repositório**

```bash
git clone https://github.com/seu-usuario/concrete_mixer_rental.git
cd concrete_mixer_rental
```

### **2. Configure o Ambiente Backend**

1.  **Ative o Ambiente Nix:**
    Na raiz do projeto, execute o comando para iniciar o shell configurado:
    ```bash
    nix-shell
    ```

2.  **Navegue até a pasta do backend e instale as dependências:**
    ```bash
    cd backend
    npm install
    ```

3.  **Configure as Variáveis de Ambiente:**
    Crie um arquivo `.env` na pasta `backend` a partir do exemplo:
    ```bash
    cp .env.example .env
    ```
    O arquivo `.env` já virá com os valores padrão para `DATABASE_URL` e `JWT_SECRET`.

4.  **Execute as Migrações do Banco de Dados:**
    O Prisma usará o schema para criar o banco de dados SQLite e suas tabelas.
    ```bash
    npx prisma migrate dev --name initial_schema
    ```

### **3. Configure o Ambiente Frontend**

1.  **Navegue até a pasta do frontend (em um novo terminal, se necessário) e instale as dependências:**
    ```bash
    cd frontend
    npm install
    ```

### **4. Execute a Aplicação**

1.  **Inicie o Servidor Backend:**
    Dentro da pasta `backend`, execute:
    ```bash
    npm run dev
    ```
    O servidor estará rodando em `http://localhost:3001`.

2.  **Inicie o Servidor Frontend:**
    Dentro da pasta `frontend`, execute:
    ```bash
    npm run dev
    ```
    A aplicação estará acessível em `http://localhost:5173`.

---

## 🚀 Como Executar o Projeto sem Nix-Shell (Alternativa)

Se você não utiliza o Nix ou prefere configurar o ambiente manualmente, siga os passos abaixo:

### **Pré-requisitos Manuais**

- **Node.js**: Versão 20.19.3 ou superior.
- **npm**: Versão 10.8.2 ou superior (geralmente vem com o Node.js).

### **1. Clone o Repositório**

```bash
git clone https://github.com/seu-usuario/concrete_mixer_rental.git
cd concrete_mixer_rental
```

### **2. Configure o Ambiente Backend**

1.  **Navegue até a pasta do backend e instale as dependências:**
    ```bash
    cd backend
    npm install
    ```

2.  **Configure as Variáveis de Ambiente:**
    Crie um arquivo `.env` na pasta `backend` a partir do exemplo:
    ```bash
    cp .env.example .env
    ```
    O arquivo `.env` já virá com os valores padrão para `DATABASE_URL` e `JWT_SECRET`.

3.  **Execute as Migrações do Banco de Dados:**
    O Prisma usará o schema para criar o banco de dados SQLite e suas tabelas.
    ```bash
    npx prisma migrate dev --name initial_schema
    ```

### **3. Configure o Ambiente Frontend**

1.  **Navegue até a pasta do frontend e instale as dependências:**
    ```bash
    cd frontend
    npm install
    ```

### **4. Execute a Aplicação**

1.  **Inicie o Servidor Backend:**
    Em um terminal, dentro da pasta `backend`, execute:
    ```bash
    npm run dev
    ```
    O servidor estará rodando em `http://localhost:3001`.

2.  **Inicie o Servidor Frontend:**
    Em outro terminal, dentro da pasta `frontend`, execute:
    ```bash
    npm run dev
    ```
    A aplicação estará acessível em `http://localhost:5173`.

---

## <caption> Tabela com as principais rotas da API </caption>

A API REST está documentada abaixo.

### **Autenticação e Usuários**

| Verbo | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/users/register` | Registra um novo usuário. |
| `POST` | `/api/users/login` | Autentica um usuário e retorna um token JWT. |
| `GET` | `/api/users` | **(Admin)** Lista todos os usuários. |
| `GET` | `/api/users/:id` | **(Admin)** Busca um usuário por ID. |
| `PUT` | `/api/users/:id` | **(Admin)** Atualiza os dados de um usuário. |

### **Betoneiras (Mixers)**

| Verbo | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/mixers` | **(Admin)** Adiciona uma nova betoneira. |
| `GET` | `/api/mixers` | Lista todas as betoneiras disponíveis. |
| `GET` | `/api/mixers/:serialCode` | Busca uma betoneira pelo seu código serial. |
| `PUT` | `/api/mixers/:serialCode` | **(Admin)** Atualiza os dados de uma betoneira. |
| `DELETE`| `/api/mixers/:serialCode` | **(Admin)** Remove uma betoneira do catálogo. |

### **Aluguéis (Rentals)**

| Verbo | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/rentals` | Cria um novo aluguel. |
| `GET` | `/api/rentals` | **(Admin)** Lista todos os aluguéis. |
| `GET` | `/api/rentals/:id` | Busca um aluguel específico por ID. |
| `GET` | `/api/rentals/user/:userId` | Lista todos os aluguéis de um usuário. |

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.