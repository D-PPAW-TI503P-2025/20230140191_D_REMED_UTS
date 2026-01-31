const { Book } = require('../models');

const getAllBooks = async (req, res) => {
    try {
        const books = await Book.findAll();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data buku', error: error.message });
    }
};

const getBookById = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil detail buku', error: error.message });
    }
};

const createBook = async (req, res) => {
    const { title, author, stock } = req.body;

    // Validasi sederhana
    if (!title || !author) {
        return res.status(400).json({ message: 'Judul dan Penulis tidak boleh kosong' });
    }
    if (stock < 0) {
        return res.status(400).json({ message: 'Stok tidak boleh kurang dari 0' });
    }

    try {
        const newBook = await Book.create({ title, author, stock, initialStock: stock });
        res.status(201).json({ message: 'Buku berhasil ditambahkan', data: newBook });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambahkan buku', error: error.message });
    }
};

const updateBook = async (req, res) => {
    const { id } = req.params;
    const { title, author, stock } = req.body;

    if (stock !== undefined && stock < 0) {
        return res.status(400).json({ message: 'Stok tidak boleh kurang dari 0' });
    }

    try {
        const book = await Book.findByPk(id);
        if (!book) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }

        await book.update({ title, author, stock });
        res.json({ message: 'Buku berhasil diupdate', data: book });
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengupdate buku', error: error.message });
    }
};

const deleteBook = async (req, res) => {
    const { id } = req.params;

    try {
        const book = await Book.findByPk(id);
        if (!book) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }

        await book.destroy();
        res.json({ message: 'Buku berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus buku', error: error.message });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
