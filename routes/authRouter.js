import express from 'express';
import { postLogin, getLoginPage } from '../controllers/authController.js';
import { isAdmin } from '../middleware/adminMiddleware.js';
import {isAuth} from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/', getLoginPage);
router.post('/', postLogin);

export default router;
