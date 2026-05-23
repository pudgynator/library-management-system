import express from 'express';
const router = express.Router();
import { isAuth } from '../middleware/authMiddleware.js';
import { getLogout } from '../controllers/logoutConroller.js';

router.get('/', isAuth, getLogout);

export default router;