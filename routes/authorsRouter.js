import express from 'express';
import { getAuthors, createAuthor, getAuthorsBooks } from '../controllers/authorsController.js';
const router = express.Router();

router.get('/', getAuthors)
router.post('/', createAuthor);
router.get('/:id', getAuthorsBooks);

export default router;
