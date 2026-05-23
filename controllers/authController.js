import { title } from 'node:process';
import { db } from '../db.js';
import bcrypt from 'bcrypt';

export const getLoginPage = (req, res) => {
    console.log('LOGIN PAGE');
     res.render('login', { title: 'Login'});
};

export const postLogin = async (req, res) => {
    try {
        const { username, password } = req.body;

        const q = `
            SELECT *
            FROM users
            WHERE username = ?
        `;

        const [users] = await db.query(q, [username]);
    
        if (users.length === 0 ) {
            return res.status(404).send({msg: 'User not found. Please register'})
        };

        const user = users[0];
    
        const isMatch = await bcrypt.compare(
            password, 
            user.password
        );

        if(!isMatch) {
            return res.status(401).send(
                'Wrong password'
            );
        };

        req.session.user = {
            id: user.user_id,
            username: user.username,
            user_role: user.user_role
        };

        res.redirect('/api/books');
    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error'
        });;
    }
};