import router from 'express';
import ArticleController from '../controllers/article.js';

const articleRouter = router.Router();

articleRouter.get('/articles', async (req, res) => {
    res.json( await ArticleController.getAllArticles(req, res) );
});

articleRouter.get('/article/:slug', async (req, res) => {
    const { slug } = req.params;
    res.json(await ArticleController.getArticleBySlug(slug, req, res));
});

articleRouter.post('/article', async (req, res) => {
    const articleData = req.body;
    articleData.published = new Date();
    articleData.image = articleData.image || '';
    articleData.author_id = 1; // Temporary author ID, replace with actual logic as needed

    const newArticle = await ArticleController.uploadNewArticle(articleData);
    res.status(201).json(newArticle);
});

articleRouter.put('/article/edit/:id', async (req, res) => {
    const { id } = req.params;
    const articleData = req.body;

    const updatedArticle = await ArticleController.editArticleById(id, articleData);
    res.json(updatedArticle);
});

articleRouter.delete('/article/:id', async (req, res) => {
    const { id } = req.params;
    
    const result = await ArticleController.deleteArticleById(id);
    res.json({ deleted: result });
});


let articles = [];

articleRouter.get('/get-articles', async (req, res) => {
    articles = await ArticleController.getAllArticles(req, res);
    
    res.json(articles);
});

export default articleRouter;
