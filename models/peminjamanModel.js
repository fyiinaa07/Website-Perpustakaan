const mongoose = require('mongoose');

const peminjamanSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  buku_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Buku',
    required: true,
  },
  nama_buku: {
    type: String,
    required: true,
  },
  tgl_pinjam: {
    type: Date,
    default: Date.now,
  },
  tgl_kembali: {
    type: Date,
    required: false, // ❗ bukan wajib
  },
  status: {
    type: String,
    enum: ['dipinjam', 'dikembalikan'],
    default: 'dipinjam',
  },
});

module.exports = mongoose.model('Peminjaman', peminjamanSchema);
