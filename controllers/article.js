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
        return this.insertNewArticle(articleData);
    }

    editArticleById(id, articleData) {
        return this.updateArticleById(id, articleData);
    }

    deleteArticleById(id) {
        console.log("Deleting article with ID:", id, Object.keys(id));
        return this.removeArticleById(id);
    }
}

export default new ArticleController;