const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = (req, res) => {
  const { nama, email, password } = req.body;

  const hashedPassword = bcrypt.hashSync(password, 8);

  const sql = 'INSERT INTO users (nama, email, password) VALUES (?, ?, ?)';
  db.query(sql, [nama, email, hashedPassword], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Register gagal', error: err });
    }
    res.json({ message: 'Register berhasil' });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], (err, result) => {
    if (result.length === 0) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }

    const user = result[0];
    const passwordValid = bcrypt.compareSync(password, user.password);

    if (!passwordValid) {
      return res.status(401).json({ message: 'Password salah' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ message: 'Login berhasil', token });
  });
};
