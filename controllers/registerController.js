import { db } from '../db.js';
import bcrypt from 'bcrypt';

export const getRegPage = (req, res) => {
    res.render('register', { 
        title: 'Register',
        error: null
    });
};

export const createUser = async (req, res) => {
    try {
        const {username, password } = req.body;
        const q1 = ` SELECT * FROM users WHERE username = ?`;
        const [isExist] = await db.query(q1, [username]);
        if (isExist.length > 0) {
            return res.status(409).render('register', { error: 'User already exists'});
        };

        const hashedPassword = await bcrypt.hash(password, 10);

        const q2 = `INSERT INTO users(username,password) VALUES (?, ?)`;
        await db.query(q2, [username, hashedPassword]);
        console.log('REDIRECT');
        res.redirect('/api/auth');

    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });;
    }
}