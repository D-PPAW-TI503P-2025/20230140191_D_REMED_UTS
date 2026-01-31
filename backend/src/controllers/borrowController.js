const { Book, BorrowLog, User, sequelize } = require('../models');

const borrowBook = async (req, res) => {
    const { bookId, latitude, longitude } = req.body;
    const userId = req.user.id;

    // Validasi input
    if (!bookId || !latitude || !longitude) {
        return res.status(400).json({ message: 'Book ID, Latitude, dan Longitude harus diisi' });
    }
    if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ message: 'Latitude dan Longitude harus berupa angka' });
    }

    const t = await sequelize.transaction();

    try {
        // Cek ketersediaan buku
        const book = await Book.findByPk(bookId, { transaction: t });

        if (!book) {
            await t.rollback();
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }

        if (book.stock <= 0) {
            await t.rollback();
            return res.status(400).json({ message: 'Stok buku habis' });
        }

        // Kurangi stok
        book.stock -= 1;
        await book.save({ transaction: t });

        // Catat peminjaman
        const borrowLog = await BorrowLog.create({
            userId,
            bookId,
            latitude,
            longitude,
            borrowDate: new Date()
        }, { transaction: t });

        await t.commit();

        res.status(201).json({
            message: 'Peminjaman berhasil',
            data: {
                bookTitle: book.title,
                borrowDetails: borrowLog
            }
        });

    } catch (error) {
        await t.rollback();
        res.status(500).json({ message: 'Gagal memproses peminjaman', error: error.message });
    }
};

const getHistory = async (req, res) => {
    try {
        const { role, id } = req.user;
        let whereClause = {};

        // Jika User biasa, hanya lihat punya sendiri
        if (role === 'user') {
            whereClause = { userId: id };
        }
        // Jika Admin, whereClause kosong (ambil semua)

        const history = await BorrowLog.findAll({
            where: whereClause,
            include: [
                { model: Book, attributes: ['title', 'author'] },
                { model: User, attributes: ['name', 'username'] }
            ],
            order: [['borrowDate', 'DESC']]
        });

        res.json(history);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil riwayat', error: error.message });
    }
};

module.exports = {
    borrowBook,
    getHistory
};
