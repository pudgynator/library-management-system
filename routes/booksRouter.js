import express from 'express';
import { getSearchBook, getBookByGenreId, createBook, deleteBook, editBook, takeBook, getMyBooks, returnBook } from '../controllers/booksController.js';
import { isAdmin } from '../middleware/adminMiddleware.js';
import { isAuth } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/', getSearchBook);
router.post('/take/:id', isAuth, takeBook);
router.get('/mybooks', isAuth, getMyBooks);
router.post('/return/:id', isAuth, returnBook);
router.get('/:id',  getBookByGenreId);
router.post('/create',isAuth, isAdmin, createBook);
router.post('/delete/:id',isAuth, isAdmin,deleteBook);
router.post('/edit/:id',isAuth, isAdmin, editBook);


export default router;
