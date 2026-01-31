const express = require('express');
require('dotenv').config();
const db = require('./config/db');

const app = express();


app.use(express.json());

// routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/buku', require('./routes/buku.routes'));
app.use('/api/peminjaman', require('./routes/peminjaman.routes'));
app.use('/api/detail-peminjaman', require('./routes/detail.routes'));
app.use('/api', require('./routes/public.routes'));

app.get('/', (req, res) => {
  res.send('API Perpustakaan Jalan');
});


app.listen(3000, () => {
  console.log('Server running di port 3000');
});
