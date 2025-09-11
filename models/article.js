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

    insertNewArticle(articleData) {
        return this.addNew(articleData);
    }

    updateArticleById(id, articleData) {
        return this.update(id, articleData);
    }

    removeArticleById(id) {
        return this.delete(id);
    }
}

export default Article;