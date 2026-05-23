import express from 'express';
const router = express.Router();
import { getRegPage, createUser} from '../controllers/registerController.js';

router.get('/', getRegPage);
router.post('/', createUser);

export default router;