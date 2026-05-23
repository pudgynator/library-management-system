import express from 'express';
import { getGenres, getGenreByID } from '../controllers/genresController.js';
import { isAuth } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/', getGenres);
router.get('/:id', getGenreByID);

export default router;
