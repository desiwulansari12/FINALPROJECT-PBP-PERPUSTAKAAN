const express = require('express');
const router = express.Router();
const peminjamanController = require('../controller/peminjaman.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/', authMiddleware, peminjamanController.tambahPeminjaman);
router.get('/', authMiddleware, peminjamanController.getSemuaPeminjaman);
router.get('/:id', authMiddleware, peminjamanController.getPeminjamanById);
router.put('/:id', authMiddleware, peminjamanController.updateStatusPeminjaman);
router.delete('/:id', authMiddleware, peminjamanController.hapusPeminjaman);

module.exports = router;
