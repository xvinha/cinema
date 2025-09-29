module.exports = (db) => {
  return {
    findAll: () => {
      return new Promise((resolve, reject) => {
        db.all("SELECT * FROM reservas", [], (err, rows) => {
          if (err) reject(err);
          else resolve(rows.map(row => ({ ...row, poltronas: JSON.parse(row.poltronas) })));
        });
      });
    },
    findById: (id) => {
      return new Promise((resolve, reject) => {
        db.get("SELECT * FROM reservas WHERE id = ?", [id], (err, row) => {
          if (err) reject(err);
          else resolve(row ? { ...row, poltronas: JSON.parse(row.poltronas) } : null);
        });
      });
    },
    findBySessaoId: (sessaoId) => {
      return new Promise((resolve, reject) => {
        db.all("SELECT * FROM reservas WHERE sessaoId = ?", [sessaoId], (err, rows) => {
          if (err) reject(err);
          else resolve(rows.map(row => ({ ...row, poltronas: JSON.parse(row.poltronas) })));
        });
      });
    },
    findByEmail: (email) => {
      return new Promise((resolve, reject) => {
        db.all("SELECT * FROM reservas WHERE emailCliente = ?", [email], (err, rows) => {
          if (err) reject(err);
          else resolve(rows.map(row => ({ ...row, poltronas: JSON.parse(row.poltronas) })));
        });
      });
    },
    save: (reserva) => {
      return new Promise((resolve, reject) => {
        db.run(
          "INSERT INTO reservas (sessaoId, emailCliente, poltronas, status) VALUES (?, ?, ?, ?)",
          [reserva.sessaoId, reserva.emailCliente, JSON.stringify(reserva.poltronas), reserva.status],
          function (err) {
            if (err) reject(err);
            else resolve({ id: this.lastID, ...reserva });
          }
        );
      });
    },
    update: (id, reserva) => {
      return new Promise((resolve, reject) => {
        db.run(
          "UPDATE reservas SET sessaoId = ?, emailCliente = ?, poltronas = ?, status = ? WHERE id = ?",
          [reserva.sessaoId, reserva.emailCliente, JSON.stringify(reserva.poltronas), reserva.status, id],
          (err) => {
            if (err) reject(err);
            else resolve({ id, ...reserva });
          }
        );
      });
    },
    delete: (id) => {
      return new Promise((resolve, reject) => {
        db.run("DELETE FROM reservas WHERE id = ?", [id], (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    },
  };
};