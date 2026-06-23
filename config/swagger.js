const swaggerUi = require('swagger-ui-express');

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Loja do Bazotti API',
    version: process.env.API_VERSION || '2.0.0',
    description: 'Documentacao da API REST da Loja do Bazotti.'
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor local'
    }
  ],
  tags: [
    { name: 'Status', description: 'Rotas de verificacao da API' },
    { name: 'Usuarios', description: 'Cadastro, login e listagem de usuarios' },
    { name: 'Categorias', description: 'CRUD de categorias' },
    { name: 'Pedidos', description: 'Operacoes de pedidos' }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      },
      userIdHeader: {
        type: 'apiKey',
        in: 'header',
        name: 'x-user-id'
      }
    },
    schemas: {
      Status: {
        type: 'object',
        properties: {
          versao: { type: 'string', example: '2.0.0' },
          status: { type: 'string', example: 'online' }
        }
      },
      UsuarioCadastro: {
        type: 'object',
        required: ['username', 'email', 'password'],
        properties: {
          username: { type: 'string', example: 'teste' },
          email: { type: 'string', format: 'email', example: 'teste@email.com' },
          password: { type: 'string', example: '123456' },
          bio: { type: 'string', example: 'usuario de teste' }
        }
      },
      UsuarioLogin: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'teste@email.com' },
          password: { type: 'string', example: '123456' }
        }
      },
      Usuario: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          username: { type: 'string', example: 'teste' },
          email: { type: 'string', example: 'teste@email.com' },
          bio: { type: 'string', example: 'usuario de teste' }
        }
      },
      AuthResponse: {
        type: 'object',
        properties: {
          status: { type: 'string', example: 'success' },
          token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
          informacoes: {
            type: 'object',
            properties: {
              usuario: { $ref: '#/components/schemas/Usuario' }
            }
          }
        }
      },
      CategoriaInput: {
        type: 'object',
        properties: {
          nome: { type: 'string', example: 'Churrasco' },
          descricao: { type: 'string', example: 'Produtos para churrasco' }
        }
      },
      Categoria: {
        allOf: [
          {
            type: 'object',
            properties: {
              id: { type: 'integer', example: 1 }
            }
          },
          { $ref: '#/components/schemas/CategoriaInput' }
        ]
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Mensagem de erro.' }
        }
      }
    }
  },
  paths: {
    '/api/status': {
      get: {
        tags: ['Status'],
        summary: 'Verifica se a API esta online',
        responses: {
          200: {
            description: 'API online',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Status' }
              }
            }
          }
        }
      }
    },
    '/api/versao': {
      get: {
        tags: ['Status'],
        summary: 'Retorna a versao e status da API',
        responses: {
          200: {
            description: 'Versao da API',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Status' }
              }
            }
          }
        }
      }
    },
    '/api/users/cadastro': {
      post: {
        tags: ['Usuarios'],
        summary: 'Cadastra um usuario',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UsuarioCadastro' }
            }
          }
        },
        responses: {
          201: {
            description: 'Usuario cadastrado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthResponse' }
              }
            }
          },
          400: { description: 'Dados invalidos' }
        }
      }
    },
    '/api/users/login': {
      post: {
        tags: ['Usuarios'],
        summary: 'Faz login e retorna um token JWT',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UsuarioLogin' }
            }
          }
        },
        responses: {
          200: {
            description: 'Login realizado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthResponse' }
              }
            }
          },
          401: { description: 'E-mail ou senha incorretos' }
        }
      }
    },
    '/api/users/listar': {
      get: {
        tags: ['Usuarios'],
        summary: 'Lista usuarios cadastrados',
        responses: {
          200: {
            description: 'Lista de usuarios',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    total: { type: 'integer', example: 1 },
                    informacoes: {
                      type: 'object',
                      properties: {
                        usuarios: {
                          type: 'array',
                          items: { $ref: '#/components/schemas/Usuario' }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/categorias': {
      get: {
        tags: ['Categorias'],
        summary: 'Lista categorias',
        security: [{ bearerAuth: [], userIdHeader: [] }],
        responses: {
          200: { description: 'Lista de categorias' },
          401: { description: 'Token ausente ou invalido' },
          403: { description: 'ID do usuario ausente ou diferente do token' }
        }
      },
      post: {
        tags: ['Categorias'],
        summary: 'Cria uma categoria',
        security: [{ bearerAuth: [], userIdHeader: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CategoriaInput' }
            }
          }
        },
        responses: {
          201: { description: 'Categoria criada' },
          400: { description: 'Dados invalidos' },
          401: { description: 'Token ausente ou invalido' },
          403: { description: 'ID do usuario ausente ou diferente do token' }
        }
      }
    },
    '/api/categorias/{id}': {
      get: {
        tags: ['Categorias'],
        summary: 'Busca categoria por ID',
        security: [{ bearerAuth: [], userIdHeader: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, example: 1 }
        ],
        responses: {
          200: { description: 'Categoria encontrada' },
          404: { description: 'Categoria nao encontrada' }
        }
      },
      put: {
        tags: ['Categorias'],
        summary: 'Atualiza uma categoria inteira',
        security: [{ bearerAuth: [], userIdHeader: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, example: 1 }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CategoriaInput' }
            }
          }
        },
        responses: {
          200: { description: 'Categoria atualizada' },
          404: { description: 'Categoria nao encontrada' }
        }
      },
      patch: {
        tags: ['Categorias'],
        summary: 'Atualiza parcialmente uma categoria',
        security: [{ bearerAuth: [], userIdHeader: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, example: 1 }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CategoriaInput' }
            }
          }
        },
        responses: {
          200: { description: 'Categoria atualizada' },
          404: { description: 'Categoria nao encontrada' }
        }
      },
      delete: {
        tags: ['Categorias'],
        summary: 'Remove uma categoria',
        security: [{ bearerAuth: [], userIdHeader: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, example: 1 }
        ],
        responses: {
          200: { description: 'Categoria removida' },
          404: { description: 'Categoria nao encontrada' }
        }
      }
    },
    '/api/pedidos/{id}': {
      delete: {
        tags: ['Pedidos'],
        summary: 'Remove um pedido',
        description: 'Remove primeiro os itens do pedido em produtos_pedidos e depois remove o pedido.',
        security: [{ bearerAuth: [], userIdHeader: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, example: 1 }
        ],
        responses: {
          200: {
            description: 'Pedido removido com sucesso',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    message: { type: 'string', example: 'Pedido removido com sucesso.' }
                  }
                }
              }
            }
          },
          404: { description: 'Pedido nao encontrado' },
          401: { description: 'Token ausente ou invalido' },
          403: { description: 'ID do usuario ausente ou diferente do token' }
        }
      }
    }
  }
};

const setupSwagger = (app) => {
  app.get('/api-docs.json', (req, res) => {
    res.json(swaggerDocument);
  });

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};

module.exports = {
  setupSwagger,
  swaggerDocument
};
