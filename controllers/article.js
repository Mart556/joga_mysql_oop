import Article from '../models/article.js';

class ArticleController extends Article {
    constructor() {
        super();

       this.articles = [];

    }

   async getAllArticles(req, res) {
    return await this.findAllArticles();
  }
}

export default new ArticleController;