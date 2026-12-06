  db.query("SELECT * FROM pacientes WHERE id = ?", [req.params.id], (err, filas) => res.json(filas));
