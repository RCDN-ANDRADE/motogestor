// Importação dos módulos principais
const express = require('express');
const cors = require('cors');
const criarBanco = require('./database');

const app = express();

// Middlewares para permitir requisições JSON e CORS
app.use(cors());
app.use(express.json());

let db;

// Rota GET: Buscar todas as entregas
app.get('/entregas', async (req, res) => {
  try {
    const entregas = await db.all('SELECT * FROM entregas');
    res.json(entregas);
  } catch (erro) {
    console.error('Erro no GET:', erro);
    res.status(500).json({ erro: 'Erro ao buscar entregas' });
  }
});

// Rota POST: Cadastrar nova entrega
app.post('/entregas', async (req, res) => {
  try {
    const { cliente, endereco, valor } = req.body;

    // Executa a inserção no banco
    const resultado = await db.run(
      'INSERT INTO entregas (cliente, endereco, valor, status) VALUES (?, ?, ?, ?)',
      [cliente, endereco, valor, 'Pendente']
    );

    // Retorna a entrega criada
    res.json({
      id: resultado.lastID,
      cliente,
      endereco,
      valor,
      status: 'Pendente'
    });
  } catch (erro) {
    console.error('Erro detalhado no POST:', erro);
    res.status(500).json({ erro: 'Erro ao salvar entrega no banco' });
  }
});

// Inicialização da aplicação
async function iniciarServidor() {
  db = await criarBanco();
  console.log('Banco de dados SQLite conectado com sucesso!');

  app.listen(3001, () => {
    console.log('Servidor rodando em http://localhost:3001');
  });
}

iniciarServidor();