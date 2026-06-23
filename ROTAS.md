# Rotas para testar a API

Servidor local:

```http
http://localhost:3000
```


## Swagger

Para subir a API com o atalho do Swagger:

```bash
npm run swagger
```

Documentacao interativa:

```http
GET http://localhost:3000/api-docs
```

JSON OpenAPI:

```http
GET http://localhost:3000/api-docs.json
```
## 1. Status da API

Use estas rotas para confirmar que o servidor esta rodando.

```http
GET http://localhost:3000/api/status
GET http://localhost:3000/api/versao
```

Resposta esperada em `/api/status`:

```json
{
  "versao": "2.0.0",
  "status": "online"
}
```

## 2. Usuarios

### Cadastrar usuario

```http
POST http://localhost:3000/api/users/cadastro
```

Body JSON:

```json
{
  "username": "teste",
  "email": "teste@email.com",
  "password": "123456",
  "bio": "usuario de teste"
}
```

A resposta retorna um `token` e os dados do usuario criado.

### Fazer login

```http
POST http://localhost:3000/api/users/login
```

Body JSON:

```json
{
  "email": "teste@email.com",
  "password": "123456"
}
```

Guarde o `token` e o `id` do usuario retornados na resposta. Eles serao usados nas rotas protegidas.

### Listar usuarios

```http
GET http://localhost:3000/api/users/listar
```

## 3. Headers das rotas protegidas

As rotas de `categorias` e `pedidos` precisam destes headers:

```http
Authorization: Bearer SEU_TOKEN_AQUI
x-user-id: ID_DO_USUARIO
```

Exemplo:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
x-user-id: 1
```

## 4. Categorias

### Listar categorias

```http
GET http://localhost:3000/api/categorias
```

### Buscar categoria por ID

```http
GET http://localhost:3000/api/categorias/1
```

### Criar categoria

```http
POST http://localhost:3000/api/categorias
```

Body JSON:

```json
{
  "nome": "Churrasco",
  "descricao": "Produtos para churrasco"
}
```

### Atualizar categoria inteira

```http
PUT http://localhost:3000/api/categorias/1
```

Body JSON:

```json
{
  "nome": "Carnes",
  "descricao": "Carnes e acompanhamentos"
}
```

### Atualizar categoria parcialmente

```http
PATCH http://localhost:3000/api/categorias/1
```

Body JSON:

```json
{
  "descricao": "Nova descricao"
}
```

### Remover categoria

```http
DELETE http://localhost:3000/api/categorias/1
```

## 5. Pedidos

### Remover pedido

```http
DELETE http://localhost:3000/api/pedidos/1
```

Headers obrigatorios:

```http
Authorization: Bearer SEU_TOKEN_AQUI
x-user-id: ID_DO_USUARIO
```

Essa rota nao precisa de body JSON.

A API remove primeiro os itens ligados ao pedido na tabela `produtos_pedidos` e depois remove o registro da tabela `pedidos`.

Resposta quando remove com sucesso:

```json
{
  "status": "success",
  "message": "Pedido removido com sucesso."
}
```

Resposta quando o pedido nao existe:

```json
{
  "message": "Pedido nao encontrado."
}
```


