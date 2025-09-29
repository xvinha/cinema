const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const port = 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public'))); // Servir frontend estático

// Inicializar DB
const db = new sqlite3.Database('./cinema.db', (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err.message);
  } else {
    console.log('Conectado ao banco de dados SQLite.');
    initDb();
  }
});

function initDb() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS filmes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        genero TEXT,
        duracaoMin INTEGER
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS sessoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filmeId INTEGER,
        dataHora TEXT,
        sala TEXT,
        FOREIGN KEY (filmeId) REFERENCES filmes(id)
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS reservas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sessaoId INTEGER,
        emailCliente TEXT,
        poltronas TEXT,  -- JSON string de array de poltronas
        status TEXT DEFAULT 'Ativa',
        FOREIGN KEY (sessaoId) REFERENCES sessoes(id)
      )
    `);

    // Dados iniciais mockados
    db.get("SELECT COUNT(*) AS count FROM filmes", (err, row) => {
      if (row.count === 0) {
        db.run("INSERT INTO filmes (titulo, genero, duracaoMin) VALUES ('Filme 1', 'Ação', 120)");
        db.run("INSERT INTO filmes (titulo, genero, duracaoMin) VALUES ('Filme 2', 'Comédia', 90)");
      }
    });
  });
}

// Controllers
const filmeController = require('./src/controllers/FilmeController')(db);
const sessaoController = require('./src/controllers/SessaoController')(db);
const reservaController = require('./src/controllers/ReservaController')(db);

// Rotas
app.use('/api/filmes', filmeController);
app.use('/api/sessoes', sessaoController);
app.use('/api/reservas', reservaController);

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});