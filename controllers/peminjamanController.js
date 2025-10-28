const Peminjaman = require('../models/peminjamanModel');
const Buku = require('../models/bukuModel');

const peminjamanController = {
  // Pinjam buku
  peminjamanBuku: async (req, res) => {
    try {
      const buku_id = req.params.id;
      const userSession = req.session.user;
      if (!userSession) return res.redirect('/auth/login');

      const buku = await Buku.findById(buku_id);
      if (!buku) return res.status(404).send("Buku tidak ditemukan");
      if (buku.stok <= 0) return res.status(400).send("Stok buku habis");

      const peminjaman = new Peminjaman({
        user_id: userSession.id,
        buku_id,
        nama_buku: buku.judul,
        tgl_pinjam: new Date(),
        status: 'dipinjam',
      });

      await peminjaman.save();
      buku.stok -= 1;
      await buku.save();

      res.redirect('/peminjaman/pribadi');
    } catch (error) {
      console.error("Error adding peminjaman:", error);
      res.status(500).send("Internal Server Error");
    }
  },

  // Daftar semua peminjaman (admin)
  getDaftarPeminjaman: async (req, res) => {
    try {
      const peminjaman = await Peminjaman.find().populate('user_id', 'nama');
      res.render('daftarPeminjaman', { peminjaman });
    } catch (error) {
      console.error("Error fetching peminjaman:", error);
      res.status(500).send("Internal Server Error");
    }
  },

  // Daftar peminjaman pribadi (user)
  getDaftarPeminjamanPribadi: async (req, res) => {
    try {
      const userId = req.session.user?.id;
      if (!userId) return res.redirect('/auth/login');

      const peminjaman = await Peminjaman.find({ user_id: userId }).populate('user_id', 'nama');
      res.render('daftarPeminjamanPribadi', { peminjaman });
    } catch (error) {
      console.error("Error fetching peminjaman pribadi:", error);
      res.status(500).send("Internal Server Error");
    }
  },

  // Kembalikan buku
  kembalikanBuku: async (req, res) => {
    try {
      const peminjamanId = req.params.id;
      const peminjaman = await Peminjaman.findById(peminjamanId);
      if (!peminjaman) return res.status(404).send("Peminjaman tidak ditemukan");

      peminjaman.tgl_kembali = new Date();
      peminjaman.status = 'dikembalikan';
      await peminjaman.save();

      const buku = await Buku.findById(peminjaman.buku_id);
      if (buku) {
        buku.stok += 1;
        await buku.save();
      }

      res.redirect('/peminjaman/pribadi');
    } catch (error) {
      console.error("Error updating peminjaman:", error);
      res.status(500).send("Internal Server Error");
    }
  }
};

module.exports = peminjamanController;
