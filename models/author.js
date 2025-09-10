import BaseSQLModel from "./base.js";

class Author extends BaseSQLModel {
  constructor() {
    super('author');
  }

    findAuthorById(id) {
        return this.findOneByField('id', id);
    }

    getAllAuthors() {
        console.log('getAllAuthors2 called');
        return this.findAll();
    }
    
}

export default Author;