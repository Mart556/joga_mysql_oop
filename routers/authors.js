import express from 'express';

const authorRouter = express.Router();

import AuthorController from '../controllers/author.js';

authorRouter.get('/authors', async (req, res) => {
    res.json( await AuthorController.findAllAuthors(req, res) );
});

authorRouter.get('/author/:id', async (req, res) => {
    const { id } = req.params;
    res.json(await AuthorController.getAuthorById(id, req, res));
});

export default authorRouter;