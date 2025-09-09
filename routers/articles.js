import router from 'express';
import ArticleController from '../controllers/article.js';

const articleRouter = router.Router();

articleRouter.get('/articles', async (req, res) => {
    res.json( await ArticleController.getAllArticles(req, res) );
});

export default articleRouter;
