module.exports = (db) => {
  return {
    findAll: () => {
      return new Promise((resolve, reject) => {
        db.all("SELECT * FROM filmes", [], (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });
    },
    findById: (id) => {
      return new Promise((resolve, reject) => {
        db.get("SELECT * FROM filmes WHERE id = ?", [id], (err, row) => {
          if (err) reject(err);
          else resolve(row);
        });
      });
    },
    save: (filme) => {
      return new Promise((resolve, reject) => {
        db.run(
          "INSERT INTO filmes (titulo, genero, duracaoMin) VALUES (?, ?, ?)",
          [filme.titulo, filme.genero, filme.duracaoMin],
          function (err) {
            if (err) reject(err);
            else resolve({ id: this.lastID, ...filme });
          }
        );
      });
    },
    update: (id, filme) => {
      return new Promise((resolve, reject) => {
        db.run(
          "UPDATE filmes SET titulo = ?, genero = ?, duracaoMin = ? WHERE id = ?",
          [filme.titulo, filme.genero, filme.duracaoMin, id],
          (err) => {
            if (err) reject(err);
            else resolve({ id, ...filme });
          }
        );
      });
    },
    delete: (id) => {
      return new Promise((resolve, reject) => {
        db.run("DELETE FROM filmes WHERE id = ?", [id], (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    },
  };
};