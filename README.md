# Zenon: Aluguel de Betoneiras

![Banner da Aplicação](frontend/src/images/banner.png)

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/index.html)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socket.io&logoColor=white)](https://socket.io/)
[![Nix](https://img.shields.io/badge/Nix-5277C3?style=for-the-badge&logo=nixos&logoColor=white)](https://nixos.org/)
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)

## 📖 Índice

- [Zenon: Aluguel de Betoneiras](#zenon-aluguel-de-betoneiras)
  - [📖 Índice](#-índice)
  - [🎯 Sobre o Projeto](#-sobre-o-projeto)
  - [🏁 Status do Projeto](#-status-do-projeto)
  - [✨ Funcionalidades Principais](#-funcionalidades-principais)
  - [📸 Screenshots](#-screenshots)
  - [🛠️ Tecnologias e Arquitetura](#️-tecnologias-e-arquitetura)
    - [**Backend**](#-backend)
    - [**Frontend**](#-frontend)
    - [**Ambiente de Desenvolvimento**](#-ambiente-de-desenvolvimento)
  - [🏗️ Conceitos de Arquitetura Aplicados](#️-conceitos-de-arquitetura-aplicados)
    - [**Padrão Observer**](#-padrão-observer)
  - [🚀 Como Executar o Projeto](#-como-executar-o-projeto)
    - [**Pré-requisitos**](#-pré-requisitos)
    - [**1. Clone o Repositório**](#-1-clone-o-repositório)
    - [**2. Configure o Ambiente Backend**](#-2-configure-o-ambiente-backend)
    - [**3. Configure o Ambiente Frontend**](#-3-configure-o-ambiente-frontend)
    - [**4. Execute a Aplicação**](#-4-execute-a-aplicação)
  - [<caption> Tabela com as principais rotas da API </caption>](#-tabela-com-as-principais-rotas-da-api-)
    - [**Autenticação e Usuários**](#-autenticação-e-usuários)
    - [**Betoneiras (Mixers)**](#-betoneiras-mixers)
    - [**Aluguéis (Rentals)**](#-aluguéis-rentals)
  - [🔮 Próximos Passos (MVP)](#-próximos-passos-mvp)
  - [📄 Licença](#-licença)

---

## 🎯 Sobre o Projeto

**Zenon Aluguel de Betoneiras** é uma aplicação web full-stack projetada para gerenciar o aluguel de betoneiras. A plataforma atende a dois tipos de perfis: **clientes**, que podem alugar equipamentos, e **administradores**, que gerenciam o inventário, os usuários e os aluguéis.

O sistema foi construído com uma arquitetura moderna, utilizando **Node.js** e **Express** no backend, com o ORM **Prisma** para interagir com um banco de dados **SQLite**. O frontend é uma Single Page Application (SPA) reativa, desenvolvida com **React** e estilizada com **Styled-Components**.

---

## 🏁 Status do Projeto

> **Protótipo Finalizado**

Este projeto é um protótipo completo e funcional, demonstrando todas as funcionalidades principais descritas abaixo. O objetivo foi construir uma base sólida e bem arquitetada que pode ser estendida para um produto mínimo viável (MVP).

---

## ✨ Funcionalidades Principais

- **Autenticação Segura**: Sistema de login e registro com tokens JWT.
- **Dois Níveis de Acesso**:
  - **Painel do Cliente**: Visualizar catálogo, alugar betoneiras e ver histórico de aluguéis.
  - **Painel Administrativo**: Gerenciamento completo de betoneiras (CRUD), usuários e aluguéis.
- **Catálogo de Equipamentos**: Exibição dos modelos de betoneiras disponíveis.
- **Sistema de Aluguel**: Funcionalidade para selecionar datas e confirmar o aluguel.
- **Atualizações em Tempo Real**: Catálogo de betoneiras e status atualizados instantaneamente via WebSockets.

---

## 📸 Screenshots

| Login | Painel do Cliente | Novo Aluguel (Passo 1) |
| :---: | :---: | :---: |
| ![Tela de Login](./screenshots/login.png) | ![Painel do Cliente](./screenshots/home-client.png) | ![Novo Aluguel - Passo 1](./screenshots/new-rent-client-step-1.png) |

| Novo Aluguel (Passo 2) | Novo Aluguel (Passo 3) | Histórico do Cliente |
| :---: | :---: | :---: |
| ![Novo Aluguel - Passo 2](./screenshots/new-rent-client-step-2.png) | ![Novo Aluguel - Passo 3](./screenshots/new-rent-client-step-3.png) | ![Histórico do Cliente](./screenshots/history-client.png) |

| Painel do Admin | Gerenciamento de Betoneiras | Gerenciamento de Aluguéis |
| :---: | :---: | :---: |
| ![Painel do Admin](./screenshots/home-admin.png) | ![Gerenciamento de Betoneiras](./screenshots/mixers-admin.png) | ![Gerenciamento de Aluguéis](./screenshots/rents-admin.png) |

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

## 🔮 Próximos Passos (MVP)

Para transformar este protótipo em um MVP (Produto Mínimo Viável), as seguintes funcionalidades seriam implementadas:

- **Integração com Meios de Pagamento**: Implementar um gateway de pagamento (como Stripe ou Mercado Pago) para automatizar a cobrança dos aluguéis.
- **Substituição do SQLite por PostgreSQL**: Migrar o banco de dados para PostgreSQL para maior escalabilidade e robustez em ambiente de produção.
- **Reestruturação do Login e Segurança**: 
  - O cadastro de novos usuários exigiria confirmação por e-mail.
  - A recuperação de senha seria feita através de um link enviado para o e-mail do usuário.
  - O administrador não teria mais acesso direto aos dados sensíveis dos usuários, garantindo maior privacidade e conformidade com a LGPD.
- **Notificações por Email**: Envio de confirmações de aluguel, lembretes e outras comunicações importantes.
- **Avaliações e Comentários**: Sistema para que os clientes possam avaliar os equipamentos e o serviço.
- **Criação de uma versão mobile**: Desenvolver um aplicativo móvel nativo (foco em desenvolvimento híbrido) para iOS e Android, expandindo o alcance da plataforma.
- **Deploy**: Hospedar a aplicação em um serviço de nuvem (como Vercel ou Netlify para o frontend e Heroku ou Render para o backend).

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.