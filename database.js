// Importa as bibliotecas para conectar ao SQLite
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

// Função para abrir a conexão e garantir a tabela correta
async function criarBanco() {
  const db = await open({
    filename: './banco.db',
    driver: sqlite3.Database
  });

  // Cria a tabela 'entregas' com todas as colunas necessárias
  await db.exec(`
    CREATE TABLE IF NOT EXISTS entregas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cliente TEXT NOT NULL,
      endereco TEXT NOT NULL,
      valor REAL NOT NULL,
      status TEXT NOT NULL
    )
  `);

  return db;
}

module.exports = criarBanco;