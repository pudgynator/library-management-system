import { db } from '../db.js';

export const getGenres = async (req, res) => {
    try {
        const [genres] = await db.query('SELECT genre_id, name FROM genres');
        res.render('genres', {genres, title: 'Genres'});
        res.status(200);
    } catch (error) {
        console.log(error);
        res.status(500).render('404', {
            message: 'Internal server error',
            title: 'Error'
        });
    }

};

export const getGenreByID = (req, res) => {
    const genreID = req.params.id;
    if (isNaN(genreID) || genreID === undefined) {
        return res.status(404).json({message: 'ERROR: ID shoud be a number'});
    };

    const q = `SELECT * FROM genres WHERE genre_id = ?`;

    db.query(q, [`${genreID}`], (err, result) => {
        if (err) { 
            return res.status(400).render('404', {
            message: 'Internal server error',
            title: 'Error'
        }); 
    };
        res.status(200).json(result);
    });

};
