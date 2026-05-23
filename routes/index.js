import express from 'express';
const router = express.Router();

import booksRouter from './booksRouter.js';
import authorsRouter from './authorsRouter.js';
import genresRouter from './genresRouter.js';
import usersRouter from './usersRouter.js';
import authRouter from './authRouter.js'
import registerRouter from './registerRouter.js'
import logoutRouter from './logoutRouter.js'


router.use('/api/books', booksRouter);
router.use('/api/authors', authorsRouter);
router.use('/api/genres', genresRouter);
router.use('/api/users', usersRouter);
router.use('/api/auth', authRouter);
router.use('/api/register', registerRouter);
router.use('/api/logout', logoutRouter);

export default router;
