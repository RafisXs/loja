# Loja do Bazotti

API REST para uma loja, desenvolvida com Node.js, Express e MySQL. O projeto possui cadastro e login de usuarios com JWT, listagem de usuarios, CRUD de categorias e exclusao de pedidos protegida por autenticacao.

## Tecnologias

- Node.js
- Express
- MySQL
- mysql2
- bcryptjs
- jsonwebtoken
- dotenv

## Estrutura principal

```text
app.js
config/database.js
controllers/
models/
routes/
middlewares/
database/loja.sql
ROTAS.md
```

## Configuracao

Crie um arquivo `.env` na raiz do projeto usando o `.env.example` como base:

```env
PORT=3000
JWT_SECRET=troque_esta_chave
API_VERSION=2.0.0

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=loja
DB_CONNECTION_LIMIT=10
```

As variaveis de tabelas e colunas tambem podem ser configuradas no `.env.example`.

## Banco de dados

O script do banco esta em:

```text
database/loja.sql
```

Ele cria o banco `loja` e as tabelas:

- `usuarios`
- `categorias`
- `clientes`
- `endereco`
- `produtos`
- `pedidos`
- `produtos_pedidos`

Para importar no MySQL:

```bash
mysql -u root -p < database/loja.sql
```

No PowerShell, caso o operador `<` nao funcione, use:

```bash
mysql -u root -p -e "source C:/caminho/para/loja/database/loja.sql"
```

## Como rodar

Instale as dependencias:

```bash
npm install
```

Inicie a API:

```bash
npm start
```

Ou:

```bash
node app.js
```

A API roda em:

```text
http://localhost:3000
```


## Swagger

Para subir a API e acessar o Swagger, voce tambem pode rodar:

```bash
npm run swagger
```

A documentacao interativa da API fica em:

```text
http://localhost:3000/api-docs
```

O JSON OpenAPI fica em:

```text
http://localhost:3000/api-docs.json
```
## Rotas

### Status

```http
GET /api/status
GET /api/versao
```

### Usuarios

```http
POST /api/users/cadastro
POST /api/users/login
GET  /api/users/listar
```

Exemplo de cadastro:

```json
{
  "username": "teste",
  "email": "teste@email.com",
  "password": "123456",
  "bio": "usuario de teste"
}
```

Exemplo de login:

```json
{
  "email": "teste@email.com",
  "password": "123456"
}
```

### Headers das rotas protegidas

As rotas protegidas precisam de token JWT e ID do usuario nos headers:

```http
Authorization: Bearer SEU_TOKEN_AQUI
x-user-id: ID_DO_USUARIO
```

### Categorias

```http
GET    /api/categorias
GET    /api/categorias/:id
POST   /api/categorias
PUT    /api/categorias/:id
PATCH  /api/categorias/:id
DELETE /api/categorias/:id
```

Exemplo de categoria:

```json
{
  "nome": "Churrasco",
  "descricao": "Produtos para churrasco"
}
```

### Pedidos

```http
DELETE /api/pedidos/:id
```

A exclusao remove primeiro os registros do pedido em `produtos_pedidos` e depois remove o pedido em `pedidos`.

Veja mais exemplos no arquivo `ROTAS.md`.


