require('dotenv').config({ quiet: true });

const express = require('express');
const { testarConexao } = require('./config/database');
const apiRoutes = require('./routes/apiRoutes');
const userRoutes = require('./routes/userRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const { setupSwagger } = require('./config/swagger');

const app = express();

app.use(express.json());

setupSwagger(app);

const iniciarServidor = async () => {
  try {
    await testarConexao();
    console.log('Conectado ao banco de dados MySQL com sucesso');

    app.listen(PORTA, () => {
      console.log(`Servidor rodando em http://localhost:${PORTA}`);
    });
  } catch (err) {
    console.error('Falha ao conectar com o banco de dados MySQL:', err.message);
    process.exit(1);
  }
};

app.use('/api', apiRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/pedidos', pedidoRoutes);

const PORTA = process.env.PORT || 3000;

iniciarServidor();




