import express from 'express';
import dotenv from 'dotenv';
import pool from './utils/db.js';

dotenv.config();

const app = express();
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


app.listen(3000, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
