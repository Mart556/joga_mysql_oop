import Article from '../models/article.js';

class ArticleController extends Article {
    constructor() {
        super();

       this.articles = [];

    }

    async getAllArticles(req, res) {
        return await this.findAllArticles();
    }

    getArticleBySlug(slug, req, res) {
        return this.findArticleBySlug(slug);
    }

    uploadNewArticle(articleData) {
        console.log(articleData)
        return this.insertNewArticle(articleData);
    }
}

export default new ArticleController;