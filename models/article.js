import BaseSQLModel from "./base.js";

class Article extends BaseSQLModel {
  constructor() {
    super('article');
  }

findAllArticles() {
    return  this.findAll();
  }
}

export default Article;