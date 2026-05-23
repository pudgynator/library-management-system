import express from 'express';
import dotenv from 'dotenv';
import session from 'express-session';
import cookie from 'cookies';
import cors from 'cors';
import { db } from './db.js';
import { fileURLToPath } from 'url';
import path from 'path';
import router from './routes/index.js'
dotenv.config();
const PORT = process.env.PORT || 3000;
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(session({
  secret: 'secret',
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    maxAge: 5*60*1000
  }
}
));

app.use(async (req, res, next) => {
  try {
    const [genres] = await db.query(
      'SELECT * FROM genres'
    );
    res.locals.genres = genres;
    res.locals.user = req.session.user;
    next();
  } catch (error) {
    console.log(error);
    next();
  }
});

app.use(express.urlencoded({extended: true}));
app.use(express.json());


app.use(cors());

app.use(router);
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

db.connect(err => {
    if (err) {
      console.error('DB error:', err);
    } else {
      console.log('Connected to MySQL');
    }
});

app.get('/', (req, res) => {
    res.send('this is library');
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`)
});