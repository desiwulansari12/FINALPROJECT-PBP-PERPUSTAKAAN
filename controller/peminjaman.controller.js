const db = require('../config/db');

exports.tambahPeminjaman = (req, res) => {
  const { user_id, tanggal_pinjam, tanggal_kembali, status } = req.body;

  const sql =
    'INSERT INTO peminjaman (user_id, tanggal_pinjam, tanggal_kembali, status) VALUES (?, ?, ?, ?)';

  db.query(
    sql,
    [user_id, tanggal_pinjam, tanggal_kembali, status],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: 'Gagal tambah peminjaman',
          error: err
        });
      }

      res.json({
        message: 'Peminjaman berhasil',
        peminjaman_id: result.insertId
      });
    }
  );
};

exports.getSemuaPeminjaman = (req, res) => {
  const sql = 'SELECT * FROM peminjaman';
  db.query(sql, (err, result) => {
    res.json(result);
  });
};

exports.getPeminjamanById = (req, res) => {
  const sql = 'SELECT * FROM peminjaman WHERE id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    res.json(result);
  });
};

exports.updateStatusPeminjaman = (req, res) => {
  const { status } = req.body;

  const sql = 'UPDATE peminjaman SET status=? WHERE id=?';
  db.query(sql, [status, req.params.id], err => {
    res.json({ message: 'Status peminjaman diupdate' });
  });
};

exports.hapusPeminjaman = (req, res) => {
  const sql = 'DELETE FROM peminjaman WHERE id=?';
  db.query(sql, [req.params.id], err => {
    res.json({ message: 'Peminjaman dihapus' });
  });
};
