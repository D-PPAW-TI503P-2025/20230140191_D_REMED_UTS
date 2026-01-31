const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');
const borrowController = require('../controllers/borrowController');
const { authMiddleware, isAdmin, isUser } = require('../middleware/authMiddleware');

const authController = require('../controllers/authController');

// Auth Routes
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Public Routes
router.get('/books', bookController.getAllBooks);
router.get('/books/:id', bookController.getBookById);

// Admin Routes (Protected)
router.post('/books', authMiddleware, isAdmin, bookController.createBook);
router.put('/books/:id', authMiddleware, isAdmin, bookController.updateBook);
router.delete('/books/:id', authMiddleware, isAdmin, bookController.deleteBook);

// User Routes (Protected)
router.post('/borrow', authMiddleware, isUser, borrowController.borrowBook);

// Shared Routes (User & Admin)
router.get('/borrow', authMiddleware, borrowController.getHistory);

module.exports = router;
