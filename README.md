# ⚙️ Cadastro de Usuários — Back-end (API)

<img width="1723" height="801" alt="Captura de tela de 2026-12-21 15-40-07" src="https://github.com/user-attachments/assets/250119ef-097f-475a-b213-01674f7777b5" />



![Node.js](https://shields.io)
![Express](https://shields.io)
![Prisma](https://shields.io)
![MongoDB](https://shields.io)

> API RESTful desenvolvida em **Node.js** e **Express** integrada ao **MongoDB Atlas** via **Prisma ORM** para gerenciamento completo de usuários (CRUD). Projeto prático desenvolvido durante as aulas do **DevClub** (com o professor Rodolfo Mori).

---

## ✨ Funcionalidades

- [x] **Criação (`POST`):** Cadastro de novos usuários com validação de tipos (`name`, `age`, `email`).
- [x] **Leitura (`GET`):** Listagem geral e filtragem dinâmica via *query parameters*.
- [x] **Atualização (`PUT`):** Edição de registros existentes através do ID.
- [x] **Exclusão (`DELETE`):** Remoção de usuários do banco de dados pelo ID.
- [x] **CORS Habilitado:** Configurado para permitir integração segura com o front-end em React.

---

## 🛣️ Endpoints da API

| Método | Rota | Corpo / Parâmetros | Descrição |
| :--- | :--- | :--- | :--- |
| `POST` | `/usuarios` | `{ "name", "age", "email" }` | Cria um novo usuário no banco |
| `GET` | `/usuarios` | `?name=...&age=...&email=...` *(opcional)* | Lista todos os usuários ou aplica filtros |
| `PUT` | `/usuarios/:id` | `{ "name", "age", "email" }` | Atualiza os dados de um usuário pelo ID |
| `DELETE` | `/usuarios/:id` | `id` na URL | Remove um usuário pelo ID |

---

## 🔗 Integração com o Front-end

Esta API alimenta a interface web do projeto:
* 👉 **[Repositório do Front-end (React)](https://github.com)**

---

## 🚀 Como executar localmente

### 1. Clone o repositório e instale as dependências

```bash
git clone https://github.com
cd cadastro-de-usuarios-backend
npm install
```

### 2. Configure as variáveis de ambiente

> [!WARNING]
> Nunca envie o arquivo `.env` real para o GitHub. Verifique se ele está listado no seu `.gitignore`.

Crie um arquivo `.env` na raiz do projeto com a sua string de conexão do MongoDB Atlas:

```env
DATABASE_URL="mongodb+srv://usuario:senha@cluster.mongodb.net/Users?retryWrites=true&w=majority"
```

### 3. Sincronize o banco e inicie o servidor

```bash
# Sincroniza o schema do Prisma com o MongoDB
npx prisma db push

# Inicia o servidor com recarregamento automático
node --watch server.js
```

O servidor estará disponível em `http://localhost:3000`.

---

## 📁 Estrutura do Projeto

```text
├── prisma/
│   └── schema.prisma    # Modelagem da coleção User no MongoDB
├── .env                 # Variáveis de ambiente (ignorado pelo Git)
├── .gitignore           # Arquivos ignorados no versionamento
├── package.json         # Dependências e scripts do projeto
└── server.js            # Configuração do Express e rotas da API
```

---

<p align="center">
  Desenvolvido por <strong>Guilherme Alberto</strong> • Estudos Full Stack no <strong>DevClub</strong>
</p>
