import BaseSQLModel from "./base.js";

class Article extends BaseSQLModel {
  constructor() {
    super('article');
  }

    findAllArticles() {
        return this.findAll();
    }

    findArticleBySlug(slug) {
        return this.findOneByField('slug', slug) ;
    }

    getAuthorById(authorId) {
        return this.findOneByField('id', authorId);
    }
}

export default Article;