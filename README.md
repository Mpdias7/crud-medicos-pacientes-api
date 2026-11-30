# CRUD Médicos e Pacientes

Este projeto é um sistema CRUD (Create, Read, Update, Delete) para gerenciar médicos e pacientes, desenvolvido com as tecnologias React (frontend), Node.js (backend) e PostgreSQL (banco de dados).

## Estrutura do Projeto

O projeto é dividido em duas partes principais: **backend** e **frontend**.

### Backend

O backend é responsável por gerenciar a lógica de negócios e a comunicação com o banco de dados. Ele utiliza o Express para criar uma API RESTful.

- **src/app.ts**: Ponto de entrada da aplicação backend, inicializa o Express e define as rotas.
- **src/controllers**: Contém os controladores para médicos e pacientes.
- **src/models**: Define os modelos de dados para médicos e pacientes.
- **src/routes**: Configura as rotas da API para médicos e pacientes.
- **src/services**: Contém a lógica de negócios para gerenciar médicos e pacientes.
- **src/middlewares**: Middleware para validação de CPF.
- **src/migrations**: Scripts SQL para inicializar o banco de dados.
- **src/config**: Configurações de conexão com o banco de dados.

### Frontend

O frontend é a interface do usuário, construída com React. Ele permite que os usuários interajam com o sistema.

- **src/App.tsx**: Componente principal que configura as rotas e renderiza as páginas.
- **src/components**: Contém componentes reutilizáveis para formulários e listas de médicos e pacientes.
- **src/pages**: Páginas que integram os componentes de lista e formulário.
- **src/services**: Funções para fazer chamadas à API relacionadas a médicos e pacientes.

## Configuração do Ambiente

### Pré-requisitos

- Node.js
- PostgreSQL

### Configuração do Backend

1. Navegue até a pasta `backend`.
2. Instale as dependências:
   ```
   npm install
   ```
3. Copie o arquivo `config.env.example` para `config.env` e preencha as variáveis:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=seu_usuario
   DB_PASSWORD=sua_senha
   DB_NAME=nome_do_banco
   PORT=3000
   ```
4. Execute as migrações para criar as tabelas no banco de dados:
   ```
   npm run migrate
   ```
5. Inicie o servidor:
   ```
   npm run dev
   ```

### Configuração do Frontend

1. Navegue até a pasta `frontend`.
2. Instale as dependências:
   ```
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```
   npm run dev
   ```

## Uso

### Opção 1: Executar Separadamente
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

### Opção 2: Executar Simultaneamente (Recomendado)
```bash
# Na raiz do projeto
npm install
npm run dev
```

Após iniciar ambos os servidores:

- **Frontend**: Acesse `http://localhost:5173` para usar a interface do usuário
- **Backend API**: O servidor estará rodando em `http://localhost:3000` respondendo às rotas `/medicos` e `/pacientes`

O frontend se comunica automaticamente com a API do backend através das configurações nos serviços.

## Escalabilidade

O projeto foi estruturado para facilitar a inclusão de novas funcionalidades e a implantação em nuvem (AWS ou outro provedor). A organização modular permite a adição de novas entidades além de médicos e pacientes.

## Contribuição

Sinta-se à vontade para contribuir com melhorias ou novas funcionalidades. Para isso, faça um fork do repositório e envie um pull request com suas alterações.