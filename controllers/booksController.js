import { db } from '../db.js';

// export const getBooks = (req, res) => {
//     const q = `
//     SELECT b.book_id, b.title, a.name AS author_name, a.surname AS author_surname, g.name AS genre_name 
//     FROM books b
//     JOIN authors a ON b.author_id = a.author_id
//     JOIN genres g ON b.genre_id = g.genre_id
//     `;

//     db.query(q, (err, result) => {
//         if (err) return res.status(500).send(err);
//         res.render('books', { allBooks: result });
//         res.status(200);
//     });
// };

export const getSearchBook = async (req ,res) => {
    try {
        const searchTitle = req.query.title;
        let q = `
        SELECT 
            b.book_id AS id, 
            b.title AS title, 
            CONCAT(a.name, ' ', a.surname) AS author, 
            g.name AS genre,
            g.genre_id AS genre_id
        FROM books b
        LEFT JOIN authors a ON b.author_id = a.author_id
        LEFT JOIN genres g ON b.genre_id = g.genre_id
        WHERE 1=1 AND b.user_id IS NULL
        `;
        const queryParams = [];

        if (searchTitle) {
            q += ` AND ( b.title LIKE ? OR CONCAT(a.name, ' ', a.surname) LIKE ?)`;
        };
        const value = `%${searchTitle}%`;
        queryParams.push(value, value)
        const [result] = await db.query(q, queryParams);

        res.render('books', { 
            allBooks: result, 
            searchTitle: searchTitle,
            title: 'Books'
        }); 
    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });
    };
};

export const takeBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id); 
        const userId = req.session.user.id;
        const q =`UPDATE books 
            SET user_id = ? 
            WHERE book_id = ?`;

        await db.query(q, [userId, bookId]);
        res.redirect('/api/books');
    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });;
    }
};

export const getMyBooks = async (req, res) => {
    try {
        const userId =req.session.user.id;
        const q = `SELECT
            b.book_id AS id,
            b.title AS title,
            g.name AS genre
        FROM books b
        LEFT JOIN genres g ON b.genre_id = g.genre_id
        WHERE b.user_id = ?`;

        const [books] = await db.query(q, [userId]);
        res.render('mybooks', {
            books,
            title: 'My Books'
        });

    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });;
        
    };
};

export const returnBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id); 

        const q =`UPDATE books 
            SET user_id = NULL 
            WHERE book_id = ?`;

        await db.query(q, [bookId]);
        res.redirect('/api/books/mybooks');
    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });;
    }
};

export const getBookByGenreId = async (req, res ) => {
    try {
        const genreId = parseInt(req.params.id);

        const q = `SELECT
                b.book_id AS id,
                b.title AS title,
                CONCAT(a.name, ' ', a.surname) AS author,
                g.name AS genre
            FROM books b
            LEFT JOIN authors a
                ON b.author_id = a.author_id
            LEFT JOIN genres g
                ON b.genre_id = g.genre_id
            WHERE b.genre_id = ? AND b.user_id IS NULL` ;
        const [result] = await db.query(q, [`${genreId}`]);

        if(result.length === 0) {
            return res.status(404).render('404', {
                message: 'Books in this genre were not found'
            });
        };
        
        res.render('books', {
            allBooks: result,
            title: 'Books'
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });;
    };

};
 
export const createBook = async (req, res) => {
    try {
        const {title, authorName, authorSurname, genre_id  } = req.body;
        if(!title ||!authorName ||!authorSurname ||!genre_id ) {
            return res.status(400).send('All fields are required');
        };

        const checkAuthor = `SELECT * FROM authors WHERE name = ? AND surname = ?`;

        const [authors] = await db.query(checkAuthor, [authorName, authorSurname]);
        let authorId;
        if (authors.length === 0 ) {
            const createAuthorQuery  = `INSERT INTO authors(name,surname) VALUES (?, ?)`;
            const [newAuthor] = await db.query(createAuthorQuery, [authorName, authorSurname]);
            authorId = newAuthor.insertId;
        } else {
            authorId = authors[0].author_id;
        };

        const addBook = `INSERT INTO books (title, author_id, genre_id) VALUES (?, ?, ?)`;
        await db.query(addBook, [title, authorId, genre_id]);
        res.redirect('/api/books');

    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });;
    };
};

export const deleteBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        const q = `DELETE FROM books WHERE book_id =?`;
        await db.query(q, [bookId]);
        res.redirect('/api/books');
    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });;
    };

};

export const editBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        const { title, genre_id } = req.body;

        const q = `UPDATE books SET title = ?, genre_id = ? WHERE book_id = ?`;
        await db.query(q, [title, genre_id, bookId]);
        res.redirect('/api/books');

    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });;
    };
    
};
