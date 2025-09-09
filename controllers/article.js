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
        
        return  this.findArticleBySlug(slug);
    }
}

export default new ArticleController;