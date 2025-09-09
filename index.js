import express from 'express';
import pool from './utils/db.js';

const app = express();
const PORT = 3000;

app.use(express.json());


app.get('/', async (req, res) => {
    try {
        // Test MySQL connection
        const one = await pool.query('SELECT 1');
        res.send('MySQL connection successful ');
        
    } catch (err) {
        console.error(err);
        res.status(500).send('MySQL connection failed');
    }
});

import articleRouter from './routers/articles.js';
app.use('/', articleRouter);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
