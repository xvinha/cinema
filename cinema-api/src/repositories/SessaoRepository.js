module.exports = (db) => {
  return {
    findAll: () => {
      return new Promise((resolve, reject) => {
        db.all("SELECT * FROM sessoes", [], (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });
    },
    findById: (id) => {
      return new Promise((resolve, reject) => {
        db.get("SELECT * FROM sessoes WHERE id = ?", [id], (err, row) => {
          if (err) reject(err);
          else resolve(row);
        });
      });
    },
    findByFilmeId: (filmeId) => {
      return new Promise((resolve, reject) => {
        db.all("SELECT * FROM sessoes WHERE filmeId = ?", [filmeId], (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });
    },
    save: (sessao) => {
      return new Promise((resolve, reject) => {
        db.run(
          "INSERT INTO sessoes (filmeId, dataHora, sala) VALUES (?, ?, ?)",
          [sessao.filmeId, sessao.dataHora, sessao.sala],
          function (err) {
            if (err) reject(err);
            else resolve({ id: this.lastID, ...sessao });
          }
        );
      });
    },
    update: (id, sessao) => {
      return new Promise((resolve, reject) => {
        db.run(
          "UPDATE sessoes SET filmeId = ?, dataHora = ?, sala = ? WHERE id = ?",
          [sessao.filmeId, sessao.dataHora, sessao.sala, id],
          (err) => {
            if (err) reject(err);
            else resolve({ id, ...sessao });
          }
        );
      });
    },
    delete: (id) => {
      return new Promise((resolve, reject) => {
        db.run("DELETE FROM sessoes WHERE id = ?", [id], (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    },
  };
};