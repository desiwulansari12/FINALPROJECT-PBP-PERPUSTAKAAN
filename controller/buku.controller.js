const db = require('../config/db');

exports.tambahBuku = (req, res) => {
  const { judul, penulis, stok } = req.body;

  const sql = 'INSERT INTO buku (judul, penulis, stok) VALUES (?, ?, ?)';
  db.query(sql, [judul, penulis, stok], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Gagal tambah buku', error: err });
    }
    res.json({ message: 'Buku berhasil ditambahkan' });
  });
};

exports.getSemuaBuku = (req, res) => {
  const sql = 'SELECT * FROM buku';
  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Gagal ambil data buku' });
    }
    res.json(result);
  });
};

exports.getBukuById = (req, res) => {
  const sql = 'SELECT * FROM buku WHERE id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    res.json(result);
  });
};

exports.updateBuku = (req, res) => {
  const { judul, penulis, stok } = req.body;

  const sql = 'UPDATE buku SET judul=?, penulis=?, stok=? WHERE id=?';
  db.query(sql, [judul, penulis, stok, req.params.id], err => {
    res.json({ message: 'Buku berhasil diupdate' });
  });
};

exports.hapusBuku = (req, res) => {
  const sql = 'DELETE FROM buku WHERE id=?';
  db.query(sql, [req.params.id], err => {
    res.json({ message: 'Buku berhasil dihapus' });
  });
};
