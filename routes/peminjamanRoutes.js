const express = require('express');
const router = express.Router();
const peminjamanController = require('../controllers/peminjamanController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/pinjam/:id', authMiddleware, peminjamanController.peminjamanBuku);
router.get('/', authMiddleware, peminjamanController.getDaftarPeminjaman); // ✅ fix route utama
router.get('/pribadi', authMiddleware, peminjamanController.getDaftarPeminjamanPribadi);
router.get('/kembalikan/:id', authMiddleware, peminjamanController.kembalikanBuku);

module.exports = router;
