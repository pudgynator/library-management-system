import { db } from '../db.js';

export const getUsers = (req, res) => {
    db.query('SELECT * FROM users', (err, result) => {
        if (err) return res.status(400).send(err);
        res.status(200).json(result);
    });
};
