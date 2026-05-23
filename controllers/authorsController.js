import { db } from '../db.js';

export const getAuthors = async (req, res) => {
    try {
        const q = `SELECT 
            a.author_id,
            CONCAT(a.name, ' ', a.surname) AS author,
            COUNT(b.book_id) AS books_count
        FROM authors a
            LEFT JOIN books b on a.author_id = b.author_id
            WHERE b.user_id IS NULL
            GROUP BY a.author_id
            ORDER BY author ASC;`;

        const [result] = await db.query(q);

        res.render('authors', {
            authors: result,
            title: 'Authors'
        })
    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });
    };
};

export const createAuthor = async (req, res) => {
    try {
        const { name,surname } = req.body;

        const q = `
            INSERT INTO authors(
                name,
                surname
            ) VALUES (?, ?)`;

        await db.query(q, [ name, surname ]);
        res.redirect('/api/authors');

    } catch(error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });
    }
};

export const getAuthorsBooks = async (req, res) => {
    try {
        const authorId = parseInt(req.params.id);
        const q =`SELECT 
            a.author_id,
            concat(a.name, ' ', a.surname) AS author,
            b.book_id,
            b.title,
            g.name as genre
        FROM authors a
        LEFT JOIN books b ON a.author_id = b.author_id
        LEFT JOIN genres g ON b.genre_id = g.genre_id
        WHERE a.author_id = ? AND b.user_id IS NULL`;

        const [result] = await db.query(q, [authorId]);

        if(result.length === 0 ) {
            return res.status(404).render('404', {message: 'Author not found'});
        };

        res.render('authors-details', {
            author: result[0].author,
            books: result,
            title: `Avaible ${result[0].author}'s Books`
        });

    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });
    }
};