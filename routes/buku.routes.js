const express = require('express');
const router = express.Router();

const bukuController = require('../controller/buku.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/', authMiddleware, bukuController.tambahBuku);
router.get('/', authMiddleware, bukuController.getSemuaBuku);
router.get('/:id', authMiddleware, bukuController.getBukuById);
router.put('/:id', authMiddleware, bukuController.updateBuku);
router.delete('/:id', authMiddleware, bukuController.hapusBuku);

module.exports = router;
