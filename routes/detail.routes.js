const express = require('express');
const router = express.Router();
const db = require('../config/db');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/', authMiddleware, (req, res) => {
  const { peminjaman_id, buku_id, jumlah } = req.body;

  const sql = `
    INSERT INTO detail_peminjaman (peminjaman_id, buku_id, jumlah)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [peminjaman_id, buku_id, jumlah], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Gagal tambah detail', error: err });
    }
    res.json({ message: 'Detail peminjaman berhasil ditambahkan' });
  });
});

router.get('/', authMiddleware, (req, res) => {
  const sql = `
    SELECT detail_peminjaman.*, buku.judul
    FROM detail_peminjaman
    JOIN buku ON detail_peminjaman.buku_id = buku.id
  `;

  db.query(sql, (err, result) => {
    res.json(result);
  });
});

router.delete('/:id', authMiddleware, (req, res) => {
  const sql = 'DELETE FROM detail_peminjaman WHERE id = ?';
  db.query(sql, [req.params.id], err => {
    res.json({ message: 'Detail peminjaman dihapus' });
  });
});

module.exports = router;
